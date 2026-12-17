import Phaser from "phaser";

const ASSET_BASE = import.meta.env.BASE_URL;
const WORLD_BACKGROUND = `${ASSET_BASE}Supermercato%20pixel%20art%20r%C3%A9tro%2016-bit.png`;
const NERD_ATLAS = `${ASSET_BASE}assets/characters/nerd/nerd_sprite_atlas.png`;

type NormalizedRect = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type InteractionPoint = {
  x: number;
  y: number;
  radius: number;
  title: string;
  message: string;
};

// Coordinates are proportions of the approved reference image, not screen pixels.
// This keeps collision and interaction geometry aligned on every display size.
const SOLID_AREAS: NormalizedRect[] = [
  { x: 0.245, y: 0.505, width: 0.285, height: 0.205 }, // fruit display
  { x: 0.205, y: 0.305, width: 0.615, height: 0.155 }, // rear shelving
  { x: 0.535, y: 0.455, width: 0.055, height: 0.245 }, // self-service kiosk
  { x: 0.815, y: 0.445, width: 0.185, height: 0.285 }, // checkout counter
  { x: 0.695, y: 0.785, width: 0.305, height: 0.215 }, // foreground display
  { x: 0.000, y: 0.625, width: 0.075, height: 0.245 } // left planter
];

const INTERACTIONS: InteractionPoint[] = [
  {
    x: 0.735,
    y: 0.565,
    radius: 0.095,
    title: "DIRETTORE",
    message: "Benvenuto! Il supermercato ha un problema: le etichette dei prezzi sono impazzite. Prima missione: impariamo a usare le variabili Python."
  },
  {
    x: 0.565,
    y: 0.705,
    radius: 0.075,
    title: "TERMINALE PREZZI",
    message: "Questo terminale aggiornerà i prezzi sugli scaffali quando il tuo codice Python sarà corretto."
  },
  {
    x: 0.425,
    y: 0.745,
    radius: 0.085,
    title: "REPARTO ORTOFRUTTA",
    message: "Qui inizierai a lavorare con prodotti, quantità e prezzi. Ogni dato potrà diventare una variabile."
  }
];

export class SupermarketScene extends Phaser.Scene {
  private player?: Phaser.Physics.Arcade.Sprite;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd?: Record<"W" | "A" | "S" | "D", Phaser.Input.Keyboard.Key>;
  private interactKey?: Phaser.Input.Keyboard.Key;
  private touchTarget?: Phaser.Math.Vector2;
  private interactionPoints: Array<InteractionPoint & { zone: Phaser.GameObjects.Zone }> = [];
  private nearbyInteraction?: InteractionPoint;
  private interactionHint?: Phaser.GameObjects.Text;
  private dialogPanel?: Phaser.GameObjects.Container;
  private dialogOpen = false;

  constructor() {
    super("supermarket");
  }

  preload(): void {
    this.load.on("loaderror", () => {
      this.game.events.emit("asset-error");
    });
    this.load.image("supermarket", WORLD_BACKGROUND);
    this.load.spritesheet("nerd", NERD_ATLAS, {
      frameWidth: 37,
      frameHeight: 39
    });
  }

  create(): void {
    const background = this.add.image(0, 0, "supermarket").setOrigin(0);
    const source = this.textures.get("supermarket").getSourceImage() as HTMLImageElement;
    // The source is a 16:9 environment: fit the complete artwork instead of cropping it.
    const scale = Math.min(960 / source.width, 540 / source.height);
    background.setScale(scale);

    const worldWidth = background.displayWidth;
    const worldHeight = background.displayHeight;
    const offsetX = (960 - worldWidth) / 2;
    const offsetY = (540 - worldHeight) / 2;
    background.setPosition(offsetX, offsetY);

    this.physics.world.setBounds(offsetX, offsetY, worldWidth, worldHeight);
    this.cameras.main.setBounds(offsetX, offsetY, worldWidth, worldHeight);
    this.cameras.main.centerOn(480, 270);

    this.createAnimations();
    this.createObstacles(offsetX, offsetY, worldWidth, worldHeight);
    this.createInteractions(offsetX, offsetY, worldWidth, worldHeight);

    // Start near the entrance, matching the small Nerd depicted in the reference scene.
    this.player = this.physics.add.sprite(
      offsetX + worldWidth * 0.145,
      offsetY + worldHeight * 0.735,
      "nerd",
      0
    );
    this.player.setScale(1.65);
    this.player.setDepth(this.player.y);
    this.player.setCollideWorldBounds(true);
    this.player.play("nerd-idle");
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.physics.add.collider(this.player, this.obstacles);

    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = this.input.keyboard.addKeys("W,A,S,D") as Record<
        "W" | "A" | "S" | "D",
        Phaser.Input.Keyboard.Key
      >;
      this.interactKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.E);
      this.input.keyboard.on("keydown-ESC", () => this.closeDialog());
    }

    this.interactionHint = this.add.text(480, 492, "ESPLORA IL SUPERMERCATO", {
      fontFamily: "monospace",
      fontSize: "13px",
      color: "#ffffff",
      backgroundColor: "#101a35",
      padding: { x: 10, y: 7 }
    }).setOrigin(0.5).setScrollFactor(0).setDepth(1000);

    // Tap/click to move: also makes the prototype playable on touch screens.
    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      if (this.dialogOpen) {
        this.closeDialog();
        return;
      }
      if (this.nearbyInteraction) {
        this.openDialog(this.nearbyInteraction);
        return;
      }
      this.touchTarget = new Phaser.Math.Vector2(pointer.worldX, pointer.worldY);
    });
  }

  private obstacles!: Phaser.Physics.Arcade.StaticGroup;

  private createAnimations(): void {
    this.anims.create({
      key: "nerd-idle",
      frames: this.anims.generateFrameNumbers("nerd", { start: 0, end: 3 }),
      frameRate: 5,
      repeat: -1
    });
    this.anims.create({
      key: "nerd-walk",
      frames: this.anims.generateFrameNumbers("nerd", { start: 4, end: 7 }),
      frameRate: 9,
      repeat: -1
    });
  }

  private createObstacles(
    offsetX: number,
    offsetY: number,
    worldWidth: number,
    worldHeight: number
  ): void {
    this.obstacles = this.physics.add.staticGroup();
    for (const area of SOLID_AREAS) {
      const obstacle = this.add.zone(
        offsetX + (area.x + area.width / 2) * worldWidth,
        offsetY + (area.y + area.height / 2) * worldHeight,
        area.width * worldWidth,
        area.height * worldHeight
      );
      this.physics.add.existing(obstacle, true);
      this.obstacles.add(obstacle);
    }
    this.obstacles.refresh();
  }

  private createInteractions(
    offsetX: number,
    offsetY: number,
    worldWidth: number,
    worldHeight: number
  ): void {
    this.interactionPoints = INTERACTIONS.map((point) => {
      const zone = this.add.zone(
        offsetX + point.x * worldWidth,
        offsetY + point.y * worldHeight,
        point.radius * 2 * worldWidth,
        point.radius * 2 * worldHeight
      );
      zone.setName(point.title);
      return { ...point, zone };
    });
  }

  private openDialog(point: InteractionPoint): void {
    if (this.dialogOpen) return;
    this.dialogOpen = true;
    const panel = this.add.container(480, 432).setScrollFactor(0).setDepth(1100);
    const width = 760;
    const background = this.add.rectangle(0, 0, width, 112, 0x101a35, 0.96)
      .setStrokeStyle(3, 0x00e5f5);
    const title = this.add.text(-width / 2 + 18, -43, point.title, {
      fontFamily: "monospace",
      fontSize: "15px",
      color: "#00e5f5",
      fontStyle: "bold"
    });
    const message = this.add.text(-width / 2 + 18, -17, point.message, {
      fontFamily: "monospace",
      fontSize: "13px",
      color: "#f0f2ff",
      wordWrap: { width: width - 36 },
      lineSpacing: 4
    });
    const close = this.add.text(width / 2 - 18, -43, "E / ESC", {
      fontFamily: "monospace",
      fontSize: "11px",
      color: "#a9a1ff"
    }).setOrigin(1, 0);
    panel.add([background, title, message, close]);
    this.dialogPanel = panel;
    this.interactionHint?.setText("PREMI E O ESC PER CONTINUARE");
  }

  private closeDialog(): void {
    if (!this.dialogOpen) return;
    this.dialogPanel?.destroy(true);
    this.dialogPanel = undefined;
    this.dialogOpen = false;
  }

  update(): void {
    if (!this.player) return;
    if (this.dialogOpen) {
      this.player.setVelocity(0, 0);
      if (this.interactKey && Phaser.Input.Keyboard.JustDown(this.interactKey)) this.closeDialog();
      return;
    }

    const speed = 145;
    const left = Boolean(this.cursors?.left?.isDown || this.wasd?.A.isDown);
    const right = Boolean(this.cursors?.right?.isDown || this.wasd?.D.isDown);
    const up = Boolean(this.cursors?.up?.isDown || this.wasd?.W.isDown);
    const down = Boolean(this.cursors?.down?.isDown || this.wasd?.S.isDown);

    let velocity = new Phaser.Math.Vector2(
      Number(right) - Number(left),
      Number(down) - Number(up)
    );

    if (velocity.length() > 0) {
      this.touchTarget = undefined;
      velocity.normalize().scale(speed);
    } else if (this.touchTarget) {
      const distance = Phaser.Math.Distance.Between(
        this.player.x,
        this.player.y,
        this.touchTarget.x,
        this.touchTarget.y
      );
      if (distance < 6) {
        this.touchTarget = undefined;
      } else {
        velocity = this.touchTarget.clone().subtract(
          new Phaser.Math.Vector2(this.player.x, this.player.y)
        ).normalize().scale(speed);
      }
    }

    this.player.setVelocity(velocity.x, velocity.y);
    if (velocity.length() > 0) {
      this.player.play("nerd-walk", true);
      if (velocity.x !== 0) this.player.setFlipX(velocity.x < 0);
    } else {
      this.player.play("nerd-idle", true);
    }
    this.player.setDepth(this.player.y);

    this.nearbyInteraction = this.interactionPoints.find((point) =>
      Phaser.Math.Distance.Between(
        this.player!.x,
        this.player!.y,
        point.zone.x,
        point.zone.y
      ) <= point.radius * 540
    );

    if (this.nearbyInteraction) {
      this.interactionHint?.setText(`[E] ${this.nearbyInteraction.title}`);
    } else {
      this.interactionHint?.setText("ESPLORA IL SUPERMERCATO");
    }

    if (this.interactKey && Phaser.Input.Keyboard.JustDown(this.interactKey) && this.nearbyInteraction) {
      this.openDialog(this.nearbyInteraction);
    }
  }
}
