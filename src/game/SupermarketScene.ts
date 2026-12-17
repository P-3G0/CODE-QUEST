import Phaser from "phaser";

const WORLD_BACKGROUND = "/Supermercato%20pixel%20art%20r%C3%A9tro%2016-bit.png";
const NERD_ATLAS = "/assets/characters/nerd/nerd_sprite_atlas.png";

export class SupermarketScene extends Phaser.Scene {
  private player?: Phaser.Physics.Arcade.Sprite;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd?: Record<"W" | "A" | "S" | "D", Phaser.Input.Keyboard.Key>;

  constructor() {
    super("supermarket");
  }

  preload(): void {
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
  }

  update(): void {
    if (!this.player || !this.cursors || !this.wasd) return;

    const speed = 150;
    const left = this.cursors.left?.isDown || this.wasd.A.isDown;
    const right = this.cursors.right?.isDown || this.wasd.D.isDown;
    const up = this.cursors.up?.isDown || this.wasd.W.isDown;
    const down = this.cursors.down?.isDown || this.wasd.S.isDown;

    const velocity = new Phaser.Math.Vector2(
      Number(Boolean(right)) - Number(Boolean(left)),
      Number(Boolean(down)) - Number(Boolean(up))
    ).normalize().scale(speed);

    this.player.setVelocity(velocity.x, velocity.y);
    if (velocity.length() > 0) {
      this.player.play("nerd-walk", true);
      if (velocity.x !== 0) this.player.setFlipX(velocity.x < 0);
    } else {
      this.player.play("nerd-idle", true);
    }
  }
}