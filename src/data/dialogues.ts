export interface Dialogue {
  speaker: 'parent' | 'child';
  english: string;
  chinese: string;
}

export interface SceneDialogues {
  sceneId: string;
  sceneName: string;
  dialogues: Dialogue[];
}

export const sceneDialogues: SceneDialogues[] = [
  {
    sceneId: 'wake',
    sceneName: 'Wake Up',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Good morning!',
        chinese: '早上好！'
      },
      {
        speaker: 'child',
        english: 'Good morning, Mom!',
        chinese: '早上好，妈妈！'
      },
      {
        speaker: 'parent',
        english: 'Time to wake up.',
        chinese: '该起床了。'
      },
      {
        speaker: 'child',
        english: 'Just five more minutes...',
        chinese: '再睡五分钟...'
      },
      {
        speaker: 'parent',
        english: 'Wakey wakey, sleepyhead!',
        chinese: '起床了，小懒虫！'
      },
      {
        speaker: 'child',
        english: 'Okay, okay, I\'m up!',
        chinese: '好啦好啦，我起来了！'
      },
      {
        speaker: 'parent',
        english: 'Did you sleep well last night?',
        chinese: '昨晚睡得好吗？'
      },
      {
        speaker: 'child',
        english: 'Yes! I had nice dreams!',
        chinese: '是的！我做了好梦！'
      }
    ]
  },
  {
    sceneId: 'wash-face',
    sceneName: 'Wash Face',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Time to wash your face.',
        chinese: '该洗脸了。'
      },
      {
        speaker: 'child',
        english: 'Do I have to?',
        chinese: '我一定要洗吗？'
      },
      {
        speaker: 'parent',
        english: 'Yes, sweetie. Let\'s start with a wet wipe.',
        chinese: '是的，宝贝。我们先把洗脸巾弄湿。'
      },
      {
        speaker: 'child',
        english: 'Wet the wipe!',
        chinese: '把洗脸巾弄湿！'
      },
      {
        speaker: 'parent',
        english: 'Wash your nose.',
        chinese: '洗一下你的鼻子。'
      },
      {
        speaker: 'child',
        english: 'Wash nose!',
        chinese: '洗鼻子！'
      },
      {
        speaker: 'parent',
        english: 'Now wash your eyes.',
        chinese: '现在洗洗你的眼睛。'
      },
      {
        speaker: 'child',
        english: 'Eyes done!',
        chinese: '眼睛洗好了！'
      },
      {
        speaker: 'parent',
        english: 'Good job! Wash your ears and forehead too.',
        chinese: '真棒！也洗洗你的耳朵和额头。'
      }
    ]
  },
  {
    sceneId: 'brush',
    sceneName: 'Brush Teeth',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Time to brush your teeth.',
        chinese: '该刷牙了。'
      },
      {
        speaker: 'child',
        english: 'Yay! Brushing time!',
        chinese: '耶！刷牙时间到了！'
      },
      {
        speaker: 'parent',
        english: 'Here is your toothbrush and toothpaste.',
        chinese: '这是你的牙刷和牙膏。'
      },
      {
        speaker: 'child',
        english: 'Thank you, Dad!',
        chinese: '谢谢爸爸！'
      },
      {
        speaker: 'parent',
        english: 'Open your mouth.',
        chinese: '张嘴。'
      },
      {
        speaker: 'child',
        english: 'Aaaaaah!',
        chinese: '啊——！'
      },
      {
        speaker: 'parent',
        english: 'Brush your teeth up and down, round and round.',
        chinese: '上上下下转圈刷牙。'
      },
      {
        speaker: 'child',
        english: 'Round and round!',
        chinese: '转圈刷！'
      },
      {
        speaker: 'parent',
        english: 'Rinse your mouth and spit it out.',
        chinese: '漱口然后吐出来。'
      },
      {
        speaker: 'child',
        english: 'Spit! Ptooey!',
        chinese: '吐！噗！'
      }
    ]
  },
  {
    sceneId: 'wash-hand',
    sceneName: 'Wash Hands',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Time to wash your hands.',
        chinese: '该洗手了。'
      },
      {
        speaker: 'child',
        english: 'But I was just playing!',
        chinese: '可是我刚才还在玩呢！'
      },
      {
        speaker: 'parent',
        english: 'I know, but we need clean hands before eating.',
        chinese: '我知道，但吃饭前我们要洗干净手。'
      },
      {
        speaker: 'child',
        english: 'Okay, okay.',
        chinese: '好吧好吧。'
      },
      {
        speaker: 'parent',
        english: 'Turn on the tap.',
        chinese: '打开水龙头。'
      },
      {
        speaker: 'child',
        english: 'Tap is on!',
        chinese: '水龙头开了！'
      },
      {
        speaker: 'parent',
        english: 'Roll up your sleeves so they don\'t get wet.',
        chinese: '卷起袖子免得打湿了。'
      },
      {
        speaker: 'child',
        english: 'Sleeves up!',
        chinese: '袖子卷起来了！'
      },
      {
        speaker: 'parent',
        english: 'Apply some soap on your hands.',
        chinese: '在手上抹上肥皂。'
      },
      {
        speaker: 'child',
        english: 'Soap, soap, soap!',
        chinese: '肥皂，肥皂，肥皂！'
      },
      {
        speaker: 'parent',
        english: 'Rub, rub, rub!',
        chinese: '搓一搓！'
      },
      {
        speaker: 'child',
        english: 'Rub, rub!',
        chinese: '搓，搓！'
      },
      {
        speaker: 'parent',
        english: 'Rinse off the soap.',
        chinese: '把肥皂洗掉。'
      },
      {
        speaker: 'child',
        english: 'All clean!',
        chinese: '洗干净了！'
      }
    ]
  },
  {
    sceneId: 'eat',
    sceneName: 'Eat Meal',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Are you hungry?',
        chinese: '你饿了吗？'
      },
      {
        speaker: 'child',
        english: 'Yes! My tummy is growling!',
        chinese: '是的！我肚子咕咕叫了！'
      },
      {
        speaker: 'parent',
        english: 'Time for a meal!',
        chinese: '要吃饭了！'
      },
      {
        speaker: 'child',
        english: 'Yay! Food time!',
        chinese: '耶！吃饭时间到了！'
      },
      {
        speaker: 'parent',
        english: 'Let me put you in your high chair.',
        chinese: '让我把你放进你的餐椅里面。'
      },
      {
        speaker: 'child',
        english: 'Up! Up!',
        chinese: '上去！上去！'
      },
      {
        speaker: 'parent',
        english: 'Put on your bib to keep your shirt clean.',
        chinese: '戴上围兜，别弄脏了衣服。'
      },
      {
        speaker: 'child',
        english: 'Bib on!',
        chinese: '围兜戴好了！'
      },
      {
        speaker: 'parent',
        english: 'Open wide!',
        chinese: '张大嘴巴！'
      },
      {
        speaker: 'child',
        english: 'Mmmm! That\'s yummy!',
        chinese: '嗯！好好吃！'
      },
      {
        speaker: 'parent',
        english: 'Are you full?',
        chinese: '你吃饱了吗？'
      },
      {
        speaker: 'child',
        english: 'Yes! My tummy is happy!',
        chinese: '是的！我的肚子很开心！'
      }
    ]
  },
  {
    sceneId: 'dress',
    sceneName: 'Get Dressed',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Time to get changed.',
        chinese: '要换衣服了。'
      },
      {
        speaker: 'child',
        english: 'New clothes? Yay!',
        chinese: '新衣服吗？耶！'
      },
      {
        speaker: 'parent',
        english: 'First, take off your pajamas.',
        chinese: '先脱掉你的睡衣。'
      },
      {
        speaker: 'child',
        english: 'Take off!',
        chinese: '脱掉！'
      },
      {
        speaker: 'parent',
        english: 'Hands up!',
        chinese: '举起手！'
      },
      {
        speaker: 'child',
        english: 'Hands up high!',
        chinese: '手举得高高的！'
      },
      {
        speaker: 'parent',
        english: 'Put on the shirt.',
        chinese: '穿上衬衫。'
      },
      {
        speaker: 'child',
        english: 'Shirt goes on!',
        chinese: '衬衫穿好了！'
      },
      {
        speaker: 'parent',
        english: 'Put your arm through the sleeve.',
        chinese: '把你的胳膊穿过你的袖子。'
      },
      {
        speaker: 'child',
        english: 'Arm in!',
        chinese: '胳膊进去了！'
      },
      {
        speaker: 'parent',
        english: 'Now the other arm.',
        chinese: '现在是另一只胳膊。'
      },
      {
        speaker: 'child',
        english: 'All done! I\'m dressed!',
        chinese: '都好了！我穿好衣服了！'
      }
    ]
  },
  {
    sceneId: 'play',
    sceneName: 'Play Toys',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Which toy do you want to play with?',
        chinese: '你想要玩哪个玩具？'
      },
      {
        speaker: 'child',
        english: 'I want the teddy bear!',
        chinese: '我想要泰迪熊！'
      },
      {
        speaker: 'parent',
        english: 'Here you go!',
        chinese: '给你！'
      },
      {
        speaker: 'child',
        english: 'Thank you! Teddy, say hello!',
        chinese: '谢谢！泰迪，打个招呼！'
      },
      {
        speaker: 'parent',
        english: 'That was fun! But now it\'s time to tidy up.',
        chinese: '玩得开心！但现在要收拾玩具了。'
      },
      {
        speaker: 'child',
        english: 'Do we have to?',
        chinese: '一定要收拾吗？'
      },
      {
        speaker: 'parent',
        english: 'Yes, let\'s put the toys away together.',
        chinese: '是的，我们一起把玩具收走吧。'
      },
      {
        speaker: 'child',
        english: 'Okay, together!',
        chinese: '好的，一起收拾！'
      },
      {
        speaker: 'parent',
        english: 'Where does this toy go?',
        chinese: '这个玩具要放哪里？'
      },
      {
        speaker: 'child',
        english: 'In the toy box!',
        chinese: '在玩具箱里！'
      },
      {
        speaker: 'parent',
        english: 'Great job! All tidy!',
        chinese: '做得好！都收拾干净了！'
      }
    ]
  },
  {
    sceneId: 'bath',
    sceneName: 'Take Bath',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Time to take a bath.',
        chinese: '该洗澡了。'
      },
      {
        speaker: 'child',
        english: 'Bath time! Yaaay!',
        chinese: '洗澡时间！耶！'
      },
      {
        speaker: 'parent',
        english: 'Let\'s fill the bathtub with warm water.',
        chinese: '我们先往浴缸放热水。'
      },
      {
        speaker: 'child',
        english: 'Water! Splish splash!',
        chinese: '水！哗啦啦！'
      },
      {
        speaker: 'parent',
        english: 'Careful, don\'t splash too much.',
        chinese: '小心点，别溅太多水。'
      },
      {
        speaker: 'child',
        english: 'Okay, Mom.',
        chinese: '好的，妈妈。'
      },
      {
        speaker: 'parent',
        english: 'Wash your body with the body wash.',
        chinese: '用沐浴露洗洗身体。'
      },
      {
        speaker: 'child',
        english: 'Wash, wash, wash!',
        chinese: '洗，洗，洗！'
      },
      {
        speaker: 'parent',
        english: 'Time to get out.',
        chinese: '该出来了。'
      },
      {
        speaker: 'child',
        english: 'Just five more minutes!',
        chinese: '再玩五分钟嘛！'
      },
      {
        speaker: 'parent',
        english: 'Let me dry you off with the towel.',
        chinese: '让我用浴巾帮你擦干。'
      },
      {
        speaker: 'child',
        english: 'I\'m dry! Snuggly and warm!',
        chinese: '我干了！暖暖和和的！'
      }
    ]
  },
  {
    sceneId: 'diaper',
    sceneName: 'Change Diaper',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Time to change your diaper.',
        chinese: '该换尿不湿了。'
      },
      {
        speaker: 'child',
        english: 'Diaper change time.',
        chinese: '换尿不湿时间。'
      },
      {
        speaker: 'parent',
        english: 'Lie down, sweetie.',
        chinese: '躺下，宝贝。'
      },
      {
        speaker: 'child',
        english: 'Lie down!',
        chinese: '躺下！'
      },
      {
        speaker: 'parent',
        english: 'Stay still, okay?',
        chinese: '不要动，好吗？'
      },
      {
        speaker: 'child',
        english: 'I\'m still!',
        chinese: '我不动！'
      },
      {
        speaker: 'parent',
        english: 'Let me take off your old diaper.',
        chinese: '我脱下你的旧尿不湿。'
      },
      {
        speaker: 'child',
        english: 'Old diaper off!',
        chinese: '旧尿不湿脱掉了！'
      },
      {
        speaker: 'parent',
        english: 'Now let me put on your new diaper.',
        chinese: '现在让我帮你换上新尿不湿。'
      },
      {
        speaker: 'child',
        english: 'New diaper! Clean!',
        chinese: '新尿不湿！干净！'
      },
      {
        speaker: 'parent',
        english: 'All done! Feels better?',
        chinese: '都好了！舒服些了吗？'
      },
      {
        speaker: 'child',
        english: 'Yes! Thank you, Daddy!',
        chinese: '是的！谢谢爸爸！'
      }
    ]
  },
  {
    sceneId: 'sleep',
    sceneName: 'Go To Sleep',
    dialogues: [
      {
        speaker: 'parent',
        english: 'Are you tired?',
        chinese: '你累了吗？'
      },
      {
        speaker: 'child',
        english: 'Yes, very tired.',
        chinese: '是的，好累啊。'
      },
      {
        speaker: 'parent',
        english: 'It\'s time to go to bed.',
        chinese: '该睡觉了。'
      },
      {
        speaker: 'child',
        english: 'Okay, bedtime.',
        chinese: '好的，睡觉时间。'
      },
      {
        speaker: 'parent',
        english: 'Let me read you a story.',
        chinese: '我给你读个故事吧。'
      },
      {
        speaker: 'child',
        english: 'Yes, please! A story!',
        chinese: '好的，好的！听故事！'
      },
      {
        speaker: 'parent',
        english: 'Once upon a time...',
        chinese: '很久很久以前...'
      },
      {
        speaker: 'child',
        english: '...Zzzzz...',
        chinese: '...呼...呼...'
      },
      {
        speaker: 'parent',
        english: 'You are sleepy already?',
        chinese: '你已经困了吗？'
      },
      {
        speaker: 'parent',
        english: 'Let me tuck you in.',
        chinese: '我给你盖好被子。'
      },
      {
        speaker: 'child',
        english: 'Snuggly and warm...',
        chinese: '暖暖和和的...'
      },
      {
        speaker: 'parent',
        english: 'Good night, sweetie.',
        chinese: '晚安，宝贝。'
      },
      {
        speaker: 'child',
        english: 'Good night, Mom. Good night, Dad.',
        chinese: '晚安，妈妈。晚安，爸爸。'
      }
    ]
  }
];

export const getDialoguesBySceneId = (sceneId: string): SceneDialogues | undefined => {
  return sceneDialogues.find(dialogue => dialogue.sceneId === sceneId);
};
