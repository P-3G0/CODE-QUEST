import Phaser from "phaser";

const ASSET_BASE = import.meta.env.BASE_URL;
const WORLD_BACKGROUND = `${ASSET_BASE}Supermercato%20pixel%20art%20r%C3%A9tro%2016-bit.png`;
const NERD_ATLAS = `${ASSET_BASE}assets/characters/nerd/nerd_sprite_atlas.png`;

export class SupermarketScene extends Phaser.Scene {
  private player?: Phaser.Physics.Arcade.Sprite;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd?: Record<"W" | "A" | "S" | "D", Phaser.Input.Keyboard.Key>;
  private touchTarget?: Phaser.Math.Vector2;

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
    const scale = Math.max(960 / source.width, 540 / source.height);
    background.setScale(scale);

    this.physics.world.setBounds(0, 0, background.displayWidth, background.displayHeight);
    this.cameras.main.setBounds(0, 0, background.displayWidth, background.displayHeight);
    this.cameras.main.centerOn(background.displayWidth / 2, background.displayHeight / 2);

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

    this.player = this.physics.add.sprite(
      background.displayWidth / 2,
      background.displayHeight / 2,
      "nerd",
      0
    );
    this.player.setScale(2);
    this.player.setCollideWorldBounds(true);
    this.player.play("nerd-idle");
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);

    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = this.input.keyboard.addKeys("W,A,S,D") as Record<
        "W" | "A" | "S" | "D",
        Phaser.Input.Keyboard.Key
      >;
    }

    // Tap/click to move: also makes the prototype playable on touch screens.
    this.input.on("pointerdown", (pointer: Phaser.Input.Pointer) => {
      this.touchTarget = new Phaser.Math.Vector2(pointer.worldX, pointer.worldY);
    });
  }

  update(): void {
    if (!this.player) return;

    const speed = 150;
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
  }
}