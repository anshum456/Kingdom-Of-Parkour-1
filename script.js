function preload() {
  this.load.spritesheet("knight", "https://i.imgur.com/qdTU4vz.png", {
    frameHeight: 32,
    frameWidth: 32
  });
  this.load.spritesheet("walkingKnight", "https://i.imgur.com/awBvyx2.png", {
    frameHeight: 32,
    frameWidth: 32
  });
  this.load.image("floor", "https://i.imgur.com/Vklqhtl.png");
  this.load.image("platformsThatGoUp", "https://i.imgur.com/RF4T45E.png");
  this.load.image("platformsThatGoDown", "https://i.imgur.com/E3wWubs.png");
  this.load.image("mudCrystal", "https://i.imgur.com/GrlFbXD.png");
  this.load.image("mudDrop", "https://i.imgur.com/5mCiDME.png");
  this.load.image("Mudom", "https://i.imgur.com/YRxysAd.png");
  this.load.image("mudBomb", "https://i.imgur.com/1Gd1OX7.png");
  this.load.image("mukPlatform", "https://i.imgur.com/7eENJbX.png");
  this.load.image("mukDownPlatform", "https://i.imgur.com/RzeN6bR.png");
  this.load.image("mukFloor", "https://i.imgur.com/kEtDfHK.png");
  this.load.image("Grimmy", "https://i.imgur.com/DYTzwMg.png");
  this.load.image("SPIKES", "https://i.imgur.com/OjPFwAp.png");
  this.load.image("wallSludge", "https://i.imgur.com/xDOBFUq.png")
  this.load.image("muckSludge", "https://i.imgur.com/fTnBxZr.png")
  this.load.image("mudWall", "https://i.imgur.com/ByHL8hk.png")
  this.load.audio(
    "medievalMusic",
    "https://res.cloudinary.com/aqjh9tmm/video/upload/v1791011564/kiravale-medieval-music-593694_3.mp3",
  );
  this.load.image("coins", "https://i.imgur.com/tXBciHB.png");
  this.load.image("grassOfPeace", "https://i.imgur.com/F02M3wX.png")
  this.load.image("wiseOldTree", "https://i.imgur.com/MVUDg27.png")
  this.load.image("donkeyReward", "https://i.imgur.com/zCbYUjN.png")
  this.load.image("bricks", "https://i.imgur.com/jf5uHtt.png")
  this.load.image("waterfall", "https://i.imgur.com/5WpQPrV.png")
  this.load.image("SHOOTA", "https://i.imgur.com/WV3lhmg.png")
  this.load.image("mudCaveCrack", "https://i.imgur.com/2tuXI5e.png")
}

function create() {
  let bgm = this.sound.add("medievalMusic");
  bgm.play({ loop: true, volume: 0.1 });
  
  
   

  for (let bricks = 0; bricks < 675; bricks++) {
    let brick1 = this.physics.add.staticImage(50 + (bricks * 96), 604, "bricks")
    .refreshBody()
    .setAlpha(0.7)
  }
  
  for (let bricks = 0; bricks < 675; bricks++) {
    let brick2 = this.physics.add.staticImage(50 + (bricks * 96), 508, "bricks")
    .refreshBody()
    .setAlpha(0.7)
  }
  
  for (let bricks = 0; bricks < 675; bricks++) {
    let brick3 = this.physics.add.staticImage(50 + (bricks * 96), 412, "bricks")
    .refreshBody()
    .setAlpha(0.7)
  }
  
  for (let bricks = 0; bricks < 675; bricks++) {
    let brick4 = this.physics.add.staticImage(50 + (bricks * 96), 316, "bricks")
    .refreshBody()
    .setAlpha(0.7)
  }
  
  for (let bricks = 0; bricks < 675; bricks++) {
    let brick5 = this.physics.add.staticImage(50 + (bricks * 96), 220, "bricks")
    .refreshBody()
    .setAlpha(0.7)
  }
  
  for (let bricks = 0; bricks < 675; bricks++) {
    let brick6 = this.physics.add.staticImage(50 + (bricks * 96), 124, "bricks")
    .refreshBody()
    .setAlpha(0.7)
  }
  
  for (let bricks = 0; bricks < 675; bricks++) {
    let brick7 = this.physics.add.staticImage(50 + (bricks * 96), 28, "bricks")
    .refreshBody()
    .setAlpha(0.7)
  }
  
  for (let mudCrystals = 0; mudCrystals < 675; mudCrystals++) {
    let mudCrystal1 = this.add.image(40 + (mudCrystals * 2000), 630, "mudCrystal")
    .setScale(2)
  }
  
  
  for (let mudCracks = 0; mudCracks < 10; mudCracks++) {
    let mudCrack1 = this.add.image(5600 + (mudCracks * 6000), 97, "mudCaveCrack")
    .setScale(2)
  }
  
 for (let levels = 0; levels < 100; levels++) {
    this.add.text(100 + (levels * 1200), 300, `LEVEL ${levels + 1}`, {
      fontFamily: 'AR DESTINE',
      fontSize: '32px',
      fill: '#ffff00'
   });
 }
  
  this.waterfall = this.add.tileSprite(2940, 304, 96, 700, 'waterfall');
  
  const uiText = this.add.text(300, 20, 'KINGDOM OF PARKOUR', {
        fontFamily: 'AR DESTINE',
        fontSize: '64px',
        fill: '#ffff00'
    });
    
    // THIS LINE MAKES THE TEXT FOLLOW THE SCREEN
    uiText.setScrollFactor(0);
  
  this.physics.world.setBounds(0, 0, 96000, 4000);
  this.cameras.main.setBounds(0, 0, 96000, 4000);

  this.player = this.physics.add.sprite(50, 600, "knight").setScale(3);
  this.player.setCollideWorldBounds(true);
  this.player.health = 5;
  this.player.body.setSize(18, 26);
  this.player.body.setOffset(7, 6);
  this.player.body.setMaxVelocity(800, 2000);
  this.player.body.setFriction(0, 0);
  this.player.setDepth(2);
  this.cameras.main.startFollow(this.player);
  this.player.setBounce(0.1);
  
  this.floorGroup = this.physics.add.staticGroup();

  for (let i = 0; i < 625; i++) {
    this.floorGroup
      .create(i * 64 + 16, 700, "floor")
      .setScale(3)
      .refreshBody();
  }
  
  this.physics.add.collider(this.player, this.floorGroup)
  
  let floatingText = this.add.text(50, 700, 'Hello and welcome to Kingdom of Parkour!', {
    fontFamily: 'Arial',
    fontSize: '20px',
    fill: '#ffffff',
    backgroundColor: '#000000', // Hex code for solid black
    padding: { x: 8, y: 4 } 
});

// 2. Animate the text floating sidewards and fading out
this.tweens.add({
    targets: floatingText,
    x: 50 + 100,          // Move 100 pixels to the side from where it started
    alpha: 0,            // Fade completely out
    duration: 10000,      // Animation takes 10 seconds
    ease: 'Power1'
});
  
  for (let endPlatform = 0; endPlatform < 50; endPlatform++) {
    let endPlatform1 = this.physics.add.staticImage(1104 + (endPlatform * 1200), 220, "platformsThatGoDown")
    .refreshBody()
    
    this.physics.add.collider(this.player, endPlatform1)
  }
  
  for (let startPlatform = 0; startPlatform < 49; startPlatform++) {
    let startPlatform1 = this.physics.add.staticImage(1296 + (startPlatform * 1200), 220, "platformsThatGoUp")
    .refreshBody()
    this.physics.add.collider(this.player, startPlatform1)
  }
  
  const levelPlatforms = this.physics.add.staticGroup();

  //LEVEL 1
  levelPlatforms.create(192, 604, "platformsThatGoUp");
  levelPlatforms.create(392, 492, "platformsThatGoUp");
  levelPlatforms.create(597, 412, "platformsThatGoUp");
  levelPlatforms.create(797, 383, "platformsThatGoUp");
  levelPlatforms.create(992, 306, "platformsThatGoUp");
  //LEVEL 2
  levelPlatforms.create(1500, 306, "platformsThatGoDown");
  levelPlatforms.create(1700, 383, "platformsThatGoDown");
  levelPlatforms.create(1796, 383, "platformsThatGoDown");
  levelPlatforms.create(1892, 383, "platformsThatGoDown");
  levelPlatforms.create(1978, 287, "platformsThatGoDown");  
  levelPlatforms.create(2200, 300, "platformsThatGoDown");
  //LEVEL 3
  levelPlatforms.create(2620, 320, "platformsThatGoDown"); 
  levelPlatforms.create(2780, 410, "platformsThatGoDown"); 
  levelPlatforms.create(2940, 500, "platformsThatGoDown"); 
  levelPlatforms.create(3100, 410, "platformsThatGoUp");   
  levelPlatforms.create(3250, 320, "platformsThatGoUp"); 
  levelPlatforms.create(3380, 300, "platformsThatGoUp");
  //LEVEL 4
  levelPlatforms.create(3880, 320, "platformsThatGoDown");
  levelPlatforms.create(4080, 420, "platformsThatGoDown");
  levelPlatforms.create(4280, 360, "platformsThatGoUp");
  levelPlatforms.create(4480, 280, "platformsThatGoUp");
  //LEVEL 5, BOMB SHOOTA TIME TOO!
  levelPlatforms.create(5000, 200, "platformsThatGoDown")
  levelPlatforms.create(5200, 220, "platformsThatGoDown")
  levelPlatforms.create(5400, 300, "platformsThatGoDown")
  levelPlatforms.create(5600, 220, "platformsThatGoUp")
  levelPlatforms.create(5800, 200, "platformsThatGoUp")
  
  const wallJump1 = this.physics.add.staticImage(1892, 287, "platformsThatGoUp");
  const wallJump2 = this.physics.add.staticImage(1892, 191, "platformsThatGoUp");

// 3. Add text
this.add.text(1796, 286, 'WALL HUG COMBO JUMP!', {
    fontFamily: 'AR DESTINE',
    fontSize: '24px',
    fill: '#ffff00'
});

  this.physics.add.collider(this.player, levelPlatforms);
  this.physics.add.collider(this.player, wallJump1)
  this.physics.add.collider(this.player, wallJump2)
  
  for (let walls = 0; walls < 50; walls++) {
    let wall1 = this.physics.add.staticImage(1200 + (walls * 1200), 604, "mudWall")
    .refreshBody()
    
    this.physics.add.collider(this.player, wall1)
  }
  
  for (let walls2 = 0; walls2 < 50; walls2++) {
    let wall2 = this.physics.add.staticImage(1200 + (walls2 * 1200), 508, "mudWall")
    .refreshBody()
    
    this.physics.add.collider(this.player, wall2)
  }
  
  for (let walls3 = 0; walls3 < 50; walls3++) {
    let wall3 = this.physics.add.staticImage(1200 + (walls3 * 1200), 412, "mudWall")
    .refreshBody()
    
    this.physics.add.collider(this.player, wall3)
  }
  
  for (let walls4 = 0; walls4 < 50; walls4++) {
    let wall4 = this.physics.add.staticImage(1200 + (walls4 * 1200), 316, "mudWall")
    .refreshBody()
    
    this.physics.add.collider(this.player, wall4)
  }
  
  for (let walls5 = 0; walls5 < 50; walls5++) {
    let wall5 = this.physics.add.staticImage(1200 + (walls5 * 1200), 220, "mudWall")
    .refreshBody()
    
    this.physics.add.collider(this.player, wall5)
  }
  
 
  
  for (let walls7 = 0; walls7 < 50; walls7++) {
    let wall7 = this.physics.add.staticImage(1200 + (walls7 * 1200), 28, "mudWall")
    .refreshBody()
    
    this.physics.add.collider(this.player, wall7)
  }
  
  
  
  this.anims.create({
    key: "idle",
    frames: this.anims.generateFrameNumbers("knight"), 
    frameRate: 8,
    repeat: -1
  });
  
  this.anims.create({
    key: "walkingNow",
    frames: this.anims.generateFrameNumbers("walkingKnight"),
    frameRate: 8,
    repeat: -1
  });
  
  this.player.play("idle");
    
  
  this.cursors = this.input.keyboard.createCursorKeys();
}

function update() {
  if (this.cursors.right.isDown) {
    this.player.setVelocityX(160);
    this.player.setFlipX(false);
  } else if (this.cursors.left.isDown) {
    this.player.setVelocityX(-160);
    this.player.setFlipX(true);
  } else {
    this.player.setVelocityX(0);
  }

  if (this.cursors.up.isDown && this.player.body.touching.down) {
    this.player.setVelocityY(-260);
    this.player.play("walkingNow", true);
    
  } else if (this.player.body.touching.down) {
    this.player.play("idle", true);
  }
  this.waterfall.tilePositionY -= 5;
}

const config = {
  type: Phaser.AUTO,
  height: 800,
  width: 1600,
  backgroundColor: "#000000",
  physics: {
    default: "arcade",
    arcade: {
      gravity: { y: 300 },
      debug: false,
    },
  },
  fps: {
    target: 60,
    forceSetTimeOut: true,
  },

  scene: {
    create,
    preload,
    update,
  },
};

new Phaser.Game(config)