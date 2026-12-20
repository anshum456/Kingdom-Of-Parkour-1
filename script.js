const SaveManager = {
  isCrazyGames: false,

  init(onReady) {
    if (window.CrazyGames && window.CrazyGames.SDK) {
      window.CrazyGames.SDK.init()
        .then(() => {
          this.isCrazyGames = window.CrazyGames.SDK.environment !== "disabled";
          if (onReady) onReady();
        })
        .catch(() => {
          this.isCrazyGames = false;
           
        });
    }
  },

  save(key, value) {
    const str = JSON.stringify(value);
    localStorage.setItem(key, str); // Always save locally for instant synchronous load
    if (this.isCrazyGames) {
      window.CrazyGames.SDK.data.setItem(key, str);
    }
  },

  load(key, defaultValue = null) {
    let raw = null;
    if (this.isCrazyGames) {
      raw = window.CrazyGames.SDK.data.getItem(key);
    }
    if (!raw) {
      raw = localStorage.getItem(key);
    }
    return raw ? JSON.parse(raw) : defaultValue;
  },

  clear(key) {
    localStorage.removeItem(key);
    if (this.isCrazyGames) {
      window.CrazyGames.SDK.data.removeItem(key);
    }
  }
};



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
  this.load.image("mudBomb", "https://i.imgur.com/nC2KiYb.png");
  this.load.image("mukPlatform", "https://i.imgur.com/7eENJbX.png");
  this.load.image("mukDownPlatform", "https://i.imgur.com/RzeN6bR.png");
  this.load.image("mukFloor", "https://i.imgur.com/kEtDfHK.png");
  this.load.image("Grimmy", "https://i.imgur.com/DYTzwMg.png");
  this.load.image("SPIKES", "https://i.imgur.com/OjPFwAp.png");
  this.load.image("slippySlip", "https://i.imgur.com/FjngaxR.png")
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
  const savedProgress = SaveManager.load("kop_save_v1");

  // 2. Initialize CrazyGames SDK in background; if cloud save is ahead, update player position
  SaveManager.init(() => {
    const cloudSave = SaveManager.load("kop_save_v1");
    console.log("SAVED!")
    if (cloudSave && cloudSave.level > this.savedLevel && this.player) {
      this.savedLevel = cloudSave.level;
      this.player.setPosition(cloudSave.x, cloudSave.y);
      this.player.health = cloudSave.health;
      this.saveStatusText.setText(`Saved: Level ${this.savedLevel}`);
    }
  });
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
      fontFamily: 'Impact',
      fontSize: '32px',
      fill: '#ffff00'
   });
 }
  
  this.waterfall = this.add.tileSprite(2940, 304, 96, 700, 'waterfall');
  
  const uiText = this.add.text(300, 20, 'KINGDOM OF PARKOUR', {
        fontFamily: 'Impact',
        fontSize: '64px',
        fill: '#ffff00'
    });
    
    // THIS LINE MAKES THE TEXT FOLLOW THE SCREEN
    uiText.setScrollFactor(0);
  
  this.physics.world.setBounds(0, 0, 96000, 4000);
  this.cameras.main.setBounds(0, 0, 96000, 4000);

  const startX = savedProgress ? savedProgress.x : 50;
  const startY = savedProgress ? savedProgress.y : 600;
  this.savedLevel = savedProgress ? savedProgress.level : 1;

  this.player = this.physics.add.sprite(startX, startY, "knight").setScale(3);
  this.player.setCollideWorldBounds(true);
  this.player.health = savedProgress ? savedProgress.health : 5;

  // --- KEEP ALL OF YOUR ORIGINAL PLAYER PHYSICS LINES RIGHT HERE ---
  this.player.body.setSize(18, 26);
  this.player.body.setOffset(7, 6);
  this.player.body.setMaxVelocity(800, 2000);
  this.player.body.setFriction(0, 0);
  this.player.setDepth(2);
  this.cameras.main.startFollow(this.player);
  this.player.setBounce(0.1);
  this.saveStatusText = this.add.text(20, 20, `Progress saved on lvl ${this.savedLevel}`, {
    fontFamily: "Impact",
    fontSize: "18px",
    fill: "#ffff00",
    padding: { x: 8, y: 4 }
  }).setScrollFactor(0).setDepth(10);

  const resetBtn = this.add.text(1420, 20, "RESET SAVE?", {
    fontFamily: "Impact",
    fontSize: "18px",
    fill: "#ffffff",
    backgroundColor: "#aa0000",
    padding: { x: 10, y: 6 }
  }).setScrollFactor(0).setDepth(10).setInteractive({ useHandCursor: true });

  resetBtn.on("pointerdown", () => {
    SaveManager.clear("kop_save_v1");
    this.savedLevel = 1;
    this.player.setPosition(50, 600);
    this.player.health = 5;
    this.saveStatusText.setText("Progress is saved");
  });
  
  this.floorGroup = this.physics.add.staticGroup();

  for (let i = 0; i < 1500; i++) {
    this.floorGroup
      .create(i * 64 + 16, 700, "floor")
      .setScale(3)
      .refreshBody();
  }
  
  this.physics.add.collider(this.player, this.floorGroup)
  
  let floatingText = this.add.text(50, 700, 'Hello and welcome to Kingdom of Parkour!', {
    fontFamily: 'Impact',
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
  this.slippyGroup = this.physics.add.staticGroup();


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
  //LVL 6
  levelPlatforms.create(6200, 306, "platformsThatGoDown")
  levelPlatforms.create(6400, 400, "platformsThatGoDown")
  levelPlatforms.create(6750, 400, "platformsThatGoDown")
  levelPlatforms.create(7000, 306, "platformsThatGoUp")
  //LVL 7
  levelPlatforms.create(7500, 350, "platformsThatGoDown")
  levelPlatforms.create(7700, 340, "platformsThatGoUp")
  levelPlatforms.create(7796, 340, "platformsThatGoDown")
  levelPlatforms.create(7892, 340, "platformsThatGoDown")
  levelPlatforms.create(8200, 297, "platformsThatGoUp")
  //LVL 8
  levelPlatforms.create(8700, 400, "platformsThatGoDown")
  levelPlatforms.create(8892, 400, "platformsThatGoDown")
  levelPlatforms.create(8988, 400, "platformsThatGoDown")
  levelPlatforms.create(9084, 400, "platformsThatGoDown")
  levelPlatforms.create(9276, 300, "platformsThatGoUp")
  //LVL 9
  levelPlatforms.create(9800, 400, "platformsThatGoDown")
  levelPlatforms.create(9896, 400, "platformsThatGoDown")
  this.slippyGroup.create(9896, 399, "slippySlip")
  levelPlatforms.create(9992, 400, "platformsThatGoDown")
  this.slippyGroup.create(9992, 399, "slippySlip")
  levelPlatforms.create(10088, 400, "platformsThatGoDown")
  this.slippyGroup.create(10088, 399, "slippySlip")
  levelPlatforms.create(10184, 400, "platformsThatGoDown")
  this.slippyGroup.create(10184, 399, "slippySlip")
  levelPlatforms.create(10280, 400, "platformsThatGoDown")
  levelPlatforms.create(10434, 300, "platformsThatGoUp")
  //LVL 10
  levelPlatforms.create(11080, 320, "platformsThatGoDown");
  levelPlatforms.create(11280, 420, "platformsThatGoDown");
  levelPlatforms.create(11480, 360, "platformsThatGoUp");
  levelPlatforms.create(11680, 280, "platformsThatGoUp");
  //LVL11
  levelPlatforms.create(12360, 400, "platformsThatGoDown");
  levelPlatforms.create(12456, 400, "platformsThatGoDown");
  levelPlatforms.create(12456, 304, "platformsThatGoUp")
  levelPlatforms.create(12458, 208, "platformsThatGoUp")
  levelPlatforms.create(12552, 400, "platformsThatGoDown");
  levelPlatforms.create(12648, 400, "platformsThatGoDown");
  levelPlatforms.create(12648, 304, "platformsThatGoUp")
  levelPlatforms.create(12650, 208, "platformsThatGoUp")
  levelPlatforms.create(12744, 400, "platformsThatGoDown");
  levelPlatforms.create(12840, 400, "platformsThatGoDown");
  levelPlatforms.create(12840, 304, "platformsThatGoUp")
  levelPlatforms.create(12842, 208, "platformsThatGoUp")
  levelPlatforms.create(12994, 400, "platformsThatGoDown");
  //LVL12
  levelPlatforms.create(13440, 400, "platformsThatGoDown");
  levelPlatforms.create(13536, 400, "platformsThatGoDown");
  this.slippyGroup.create(13536, 399, "slippySlip")
  levelPlatforms.create(13632, 400, "platformsThatGoDown");
  this.slippyGroup.create(13632, 399, "slippySlip")
  levelPlatforms.create(13728, 400, "platformsThatGoDown");
  this.slippyGroup.create(13828, 399, "slippySlip")
  levelPlatforms.create(13824, 400, "platformsThatGoDown");
  this.slippyGroup.create(13824, 399, "slippySlip")
  levelPlatforms.create(13920, 400, "platformsThatGoDown");
  this.slippyGroup.create(13920, 399, "slippySlip")
  levelPlatforms.create(14016, 400, "platformsThatGoDown");
  this.slippyGroup.create(14016, 399, "slippySlip")
  levelPlatforms.create(14112, 400, "platformsThatGoDown");
  levelPlatforms.create(14112, 304, "platformsThatGoUp")
  levelPlatforms.create(14114, 208, "platformsThatGoUp")
  //LVL 13
  levelPlatforms.create(14620, 320, "platformsThatGoDown"); 
  levelPlatforms.create(14780, 410, "platformsThatGoDown"); 
  levelPlatforms.create(14940, 500, "platformsThatGoDown"); 
  levelPlatforms.create(15100, 410, "platformsThatGoUp");   
  levelPlatforms.create(15250, 320, "platformsThatGoUp"); 
  levelPlatforms.create(15380, 300, "platformsThatGoUp");
  //LVL 14
  levelPlatforms.create(15880, 320, "platformsThatGoDown");
  levelPlatforms.create(16080, 420, "platformsThatGoDown");
  levelPlatforms.create(16280, 360, "platformsThatGoUp");
  levelPlatforms.create(16480, 280, "platformsThatGoUp");
  //LVL 15
  levelPlatforms.create(17000, 200, "platformsThatGoDown")
  levelPlatforms.create(17200, 220, "platformsThatGoDown")
  levelPlatforms.create(17400, 300, "platformsThatGoDown")
  levelPlatforms.create(17600, 220, "platformsThatGoUp")
  levelPlatforms.create(17800, 200, "platformsThatGoUp")
   
  this.isSlipping = false;

this.physics.add.overlap(this.player, this.slippyGroup, () => {
    this.isSlipping = true;
});
  
     
   
   // 1. Mud bomb group (create once in create())
  this.mudBombs = this.physics.add.group({
    allowGravity: false
  });

  // 2. SHOOTA at the top-middle of Level 6 (not rotated!)
  const lvl6Shoota = this.physics.add
    .staticImage(6600, 60, "SHOOTA")
    .setScale(2);

  // 3. Fire a mud bomb straight down every 3 seconds (3000ms)
  this.time.addEvent({
    delay: 3000,
    loop: true,
    callback: () => {
      if (Math.abs(this.player.x - lvl6Shoota.x) < 1400) {
        const bomb = this.mudBombs.create(lvl6Shoota.x, lvl6Shoota.y + 30, "mudBomb");
        bomb.setScale(1);
        bomb.setVelocity(0, 350); // Moves straight down
        
        this.time.delayedCall(3000, () => {
          if (bomb.active) bomb.destroy();
        });
      }
    }
  });
   
   

  // 4. Respawn knight at their saved checkpoint if hit by a mud bomb
  this.physics.add.overlap(this.player, this.mudBombs, (player, bomb) => {
    bomb.destroy();
    const saved = SaveManager.load("kop_save_v1");
    player.setPosition(saved ? saved.x : 50, saved ? saved.y : 600);
    player.setVelocity(0, 0);
  });

  
  const wallJump1 = this.physics.add.staticImage(1892, 287, "platformsThatGoUp");
  const wallJump2 = this.physics.add.staticImage(1892, 191, "platformsThatGoUp");
  const wallJump3 = this.physics.add.staticImage(7796, 244, "platformsThatGoUp")
  const wallJump4 = this.physics.add.staticImage(7798, 158, "platformsThatGoUp")
  const disapearo1 = this.add.image(8796, 400, "platformsThatGoDown")
  const disapearo2 = this.add.image(9180, 400, "platformsThatGoDown")
// 3. Add text
this.add.text(1796, 286, 'WALL HUG COMBO JUMP!', {
    fontFamily: 'Impact',
    fontSize: '24px',
    fill: '#ffff00'
});
 this.add.text(8748, 400, "I AM FAKE", {
   fontFamily: "Arial",
   fontSize: "10px",
   fill: "#fa0000"
 })
   this.add.text(9132, 400, "I AM FAKE", {
   fontFamily: "Arial",
   fontSize: "10px",
   fill: "#fa0000"
 })

  this.physics.add.collider(this.player, levelPlatforms);
  this.physics.add.collider(this.player, wallJump1)
  this.physics.add.collider(this.player, wallJump2)
  this.physics.add.collider(this.player, wallJump3)
  this.physics.add.collider(this.player, wallJump4)
  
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
  if (!this.player) return;
  
  if (this.cursors.right.isDown) {
    this.player.setVelocityX(160)
    this.player.setFlipX(false);
  } else if (this.cursors.left.isDown) {
    this.player.setVelocityX(-160)
    this.player.setFlipX(true);
  } else {
    this.player.setVelocityX(0);
  }

  if (this.cursors.up.isDown && this.player.body.touching.down) {
    this.player.setVelocityY(-260)
    this.player.play("walkingNow", true);
    
  } else if (this.player.body.touching.down) {
    this.player.play("idle", true);
  }
  
  if (this.isSlipping && this.cursors.right.isDown) {
    // Lower drag or maintain momentum so the player slides
    this.player.setVelocityX(260)
} else {
    // Normal snappy stopping when on regular platforms
    this.player.setDragX(1000); 
}

// Reset for the next frame
this.isSlipping = false;
  
  this.waterfall.tilePositionY -= 5;
  
  if (this.cursors.right.isDown && this.player.body.touching) {
    
  }
  
  const currentLevel = Math.floor(this.player.x / 1200) + 1;
  if (currentLevel > this.savedLevel) {
    this.savedLevel = currentLevel;
    SaveManager.save("kop_save_v1", {
      level: currentLevel,
      x: (currentLevel - 1) * 1200 + 96,
      y: 120,
      health: this.player.health
    });
    this.saveStatusText.setText(`Saved: Level ${currentLevel}!`);
  }
}


const config = {
  type: Phaser.AUTO,
  parent: "game-container",
  height: 800,
  width: 1600,
  pixelArt: true,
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


  new Phaser.Game(config);