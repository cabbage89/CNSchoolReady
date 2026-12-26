// 儿童英语常见名词与场景句子（离线内置）
const w = (id, emoji, en, zh, ipa) => ({ id, emoji, en, zh, ipa })

export const nounCategories = [
  {
    id: 'animals', name: '动物', emoji: '🐶',
    words: [
      w('dog', '🐶', 'dog', '狗', '/dɒɡ/'), w('cat', '🐱', 'cat', '猫', '/kæt/'),
      w('bird', '🐦', 'bird', '鸟', '/bɜːd/'), w('fish', '🐟', 'fish', '鱼', '/fɪʃ/'),
      w('rabbit', '🐰', 'rabbit', '兔子', '/ˈræbɪt/'), w('bear', '🐻', 'bear', '熊', '/beə/'),
      w('panda', '🐼', 'panda', '熊猫', '/ˈpændə/'), w('tiger', '🐯', 'tiger', '老虎', '/ˈtaɪɡə/'),
      w('lion', '🦁', 'lion', '狮子', '/ˈlaɪən/'), w('elephant', '🐘', 'elephant', '大象', '/ˈelɪfənt/'),
      w('monkey', '🐵', 'monkey', '猴子', '/ˈmʌŋki/'), w('duck', '🦆', 'duck', '鸭子', '/dʌk/'),
      w('pig', '🐷', 'pig', '猪', '/pɪɡ/'), w('cow', '🐮', 'cow', '奶牛', '/kaʊ/'),
      w('horse', '🐴', 'horse', '马', '/hɔːs/'), w('sheep', '🐑', 'sheep', '绵羊', '/ʃiːp/'),
    ],
  },
  {
    id: 'fruits', name: '水果蔬菜', emoji: '🍎',
    words: [
      w('apple', '🍎', 'apple', '苹果', '/ˈæpl/'), w('banana', '🍌', 'banana', '香蕉', '/bəˈnɑːnə/'),
      w('orange', '🍊', 'orange', '橙子', '/ˈɒrɪndʒ/'), w('grape', '🍇', 'grape', '葡萄', '/ɡreɪp/'),
      w('pear', '🍐', 'pear', '梨', '/peə/'), w('peach', '🍑', 'peach', '桃子', '/piːtʃ/'),
      w('watermelon', '🍉', 'watermelon', '西瓜', '/ˈwɔːtəmelən/'), w('strawberry', '🍓', 'strawberry', '草莓', '/ˈstrɔːbəri/'),
      w('tomato', '🍅', 'tomato', '西红柿', '/təˈmɑːtəʊ/'), w('potato', '🥔', 'potato', '土豆', '/pəˈteɪtəʊ/'),
      w('carrot', '🥕', 'carrot', '胡萝卜', '/ˈkærət/'), w('corn', '🌽', 'corn', '玉米', '/kɔːn/'),
    ],
  },
  {
    id: 'food', name: '食物饮料', emoji: '🍞',
    words: [
      w('bread', '🍞', 'bread', '面包', '/bred/'), w('milk', '🥛', 'milk', '牛奶', '/mɪlk/'),
      w('water', '💧', 'water', '水', '/ˈwɔːtə/'), w('juice', '🧃', 'juice', '果汁', '/dʒuːs/'),
      w('egg', '🥚', 'egg', '鸡蛋', '/eɡ/'), w('rice', '🍚', 'rice', '米饭', '/raɪs/'),
      w('noodle', '🍜', 'noodle', '面条', '/ˈnuːdl/'), w('cake', '🎂', 'cake', '蛋糕', '/keɪk/'),
      w('cookie', '🍪', 'cookie', '饼干', '/ˈkʊki/'), w('cheese', '🧀', 'cheese', '奶酪', '/tʃiːz/'),
      w('soup', '🍲', 'soup', '汤', '/suːp/'), w('ice cream', '🍦', 'ice cream', '冰淇淋', '/aɪs kriːm/'),
    ],
  },
  {
    id: 'people', name: '家人朋友', emoji: '👨‍👩‍👧',
    words: [
      w('mom', '👩', 'mom', '妈妈', '/mɒm/'), w('dad', '👨', 'dad', '爸爸', '/dæd/'),
      w('baby', '👶', 'baby', '宝宝', '/ˈbeɪbi/'), w('brother', '👦', 'brother', '哥哥/弟弟', '/ˈbrʌðə/'),
      w('sister', '👧', 'sister', '姐姐/妹妹', '/ˈsɪstə/'), w('grandma', '👵', 'grandma', '奶奶/外婆', '/ˈɡrænmɑː/'),
      w('grandpa', '👴', 'grandpa', '爷爷/外公', '/ˈɡrænpɑː/'), w('friend', '🧑‍🤝‍🧑', 'friend', '朋友', '/frend/'),
      w('teacher', '👩‍🏫', 'teacher', '老师', '/ˈtiːtʃə/'), w('doctor', '👩‍⚕️', 'doctor', '医生', '/ˈdɒktə/'),
      w('boy', '🧒', 'boy', '男孩', '/bɔɪ/'), w('girl', '👧🏻', 'girl', '女孩', '/ɡɜːl/'),
    ],
  },
  {
    id: 'body', name: '身体部位', emoji: '👀',
    words: [
      w('head', '🙂', 'head', '头', '/hed/'), w('eye', '👁️', 'eye', '眼睛', '/aɪ/'),
      w('ear', '👂', 'ear', '耳朵', '/ɪə/'), w('nose', '👃', 'nose', '鼻子', '/nəʊz/'),
      w('mouth', '👄', 'mouth', '嘴巴', '/maʊθ/'), w('hand', '✋', 'hand', '手', '/hænd/'),
      w('foot', '🦶', 'foot', '脚', '/fʊt/'), w('leg', '🦵', 'leg', '腿', '/leɡ/'),
      w('arm', '💪', 'arm', '手臂', '/ɑːm/'), w('hair', '💇', 'hair', '头发', '/heə/'),
      w('tooth', '🦷', 'tooth', '牙齿', '/tuːθ/'), w('face', '😊', 'face', '脸', '/feɪs/'),
    ],
  },
  {
    id: 'school', name: '学习用品', emoji: '🎒',
    words: [
      w('book', '📖', 'book', '书', '/bʊk/'), w('pen', '🖊️', 'pen', '钢笔', '/pen/'),
      w('pencil', '✏️', 'pencil', '铅笔', '/ˈpensl/'), w('ruler', '📏', 'ruler', '尺子', '/ˈruːlə/'),
      w('bag', '🎒', 'bag', '书包', '/bæɡ/'), w('eraser', '🧽', 'eraser', '橡皮', '/ɪˈreɪzə/'),
      w('crayon', '🖍️', 'crayon', '蜡笔', '/ˈkreɪən/'), w('desk', '🪑', 'desk', '书桌', '/desk/'),
      w('chair', '💺', 'chair', '椅子', '/tʃeə/'), w('paper', '📄', 'paper', '纸', '/ˈpeɪpə/'),
      w('glue', '🧴', 'glue', '胶水', '/ɡluː/'), w('scissors', '✂️', 'scissors', '剪刀', '/ˈsɪzəz/'),
    ],
  },
  {
    id: 'toys', name: '玩具游戏', emoji: '🧸',
    words: [
      w('ball', '⚽', 'ball', '球', '/bɔːl/'), w('doll', '🪆', 'doll', '洋娃娃', '/dɒl/'),
      w('kite', '🪁', 'kite', '风筝', '/kaɪt/'), w('robot', '🤖', 'robot', '机器人', '/ˈrəʊbɒt/'),
      w('blocks', '🧱', 'blocks', '积木', '/blɒks/'), w('teddy bear', '🧸', 'teddy bear', '泰迪熊', '/ˈtedi beə/'),
      w('toycar', '🚗', 'toy car', '玩具汽车', '/tɔɪ kɑː/'), w('train', '🚂', 'train', '火车', '/treɪn/'),
      w('plane', '✈️', 'plane', '飞机', '/pleɪn/'), w('boat', '⛵', 'boat', '小船', '/bəʊt/'),
      w('balloon', '🎈', 'balloon', '气球', '/bəˈluːn/'), w('drum', '🥁', 'drum', '鼓', '/drʌm/'),
    ],
  },
  {
    id: 'transport', name: '交通工具', emoji: '🚌',
    words: [
      w('bus', '🚌', 'bus', '公交车', '/bʌs/'), w('car', '🚗', 'car', '小汽车', '/kɑː/'),
      w('bike', '🚲', 'bike', '自行车', '/baɪk/'), w('subway', '🚇', 'subway', '地铁', '/ˈsʌbweɪ/'),
      w('ship', '🚢', 'ship', '轮船', '/ʃɪp/'), w('taxi', '🚕', 'taxi', '出租车', '/ˈtæksi/'),
      w('truck', '🚚', 'truck', '卡车', '/trʌk/'), w('helicopter', '🚁', 'helicopter', '直升机', '/ˈhelɪkɒptə/'),
    ],
  },
  {
    id: 'home', name: '家居物品', emoji: '🛏️',
    words: [
      w('bed', '🛏️', 'bed', '床', '/bed/'), w('table', '🪑', 'table', '桌子', '/ˈteɪbl/'),
      w('sofa', '🛋️', 'sofa', '沙发', '/ˈsəʊfə/'), w('door', '🚪', 'door', '门', '/dɔː/'),
      w('window', '🪟', 'window', '窗户', '/ˈwɪndəʊ/'), w('lamp', '💡', 'lamp', '台灯', '/læmp/'),
      w('clock', '⏰', 'clock', '时钟', '/klɒk/'), w('cup', '🥤', 'cup', '杯子', '/kʌp/'),
      w('spoon', '🥄', 'spoon', '勺子', '/spuːn/'), w('bowl', '🥣', 'bowl', '碗', '/bəʊl/'),
      w('towel', '🧻', 'towel', '毛巾', '/ˈtaʊəl/'), w('pillow', '🛌', 'pillow', '枕头', '/ˈpɪləʊ/'),
      w('key', '🔑', 'key', '钥匙', '/kiː/'),
    ],
  },
  {
    id: 'clothes', name: '衣服穿戴', emoji: '👕',
    words: [
      w('hat', '🎩', 'hat', '帽子', '/hæt/'), w('shirt', '👕', 'shirt', '衬衫', '/ʃɜːt/'),
      w('dress', '👗', 'dress', '连衣裙', '/dres/'), w('coat', '🧥', 'coat', '外套', '/kəʊt/'),
      w('socks', '🧦', 'socks', '袜子', '/sɒks/'), w('shoes', '👟', 'shoes', '鞋子', '/ʃuːz/'),
      w('gloves', '🧤', 'gloves', '手套', '/ɡlʌvz/'), w('scarf', '🧣', 'scarf', '围巾', '/skɑːf/'),
      w('pants', '👖', 'pants', '裤子', '/pænts/'), w('skirt', '🩱', 'skirt', '短裙', '/skɜːt/'),
    ],
  },
  {
    id: 'nature', name: '自然天气', emoji: '🌈',
    words: [
      w('sun', '☀️', 'sun', '太阳', '/sʌn/'), w('moon', '🌙', 'moon', '月亮', '/muːn/'),
      w('star', '⭐', 'star', '星星', '/stɑː/'), w('cloud', '☁️', 'cloud', '云', '/klaʊd/'),
      w('rain', '🌧️', 'rain', '雨', '/reɪn/'), w('snow', '❄️', 'snow', '雪', '/snəʊ/'),
      w('wind', '💨', 'wind', '风', '/wɪnd/'), w('tree', '🌳', 'tree', '树', '/triː/'),
      w('flower', '🌸', 'flower', '花', '/ˈflaʊə/'), w('grass', '🌱', 'grass', '草', '/ɡrɑːs/'),
      w('mountain', '⛰️', 'mountain', '山', '/ˈmaʊntən/'), w('sea', '🌊', 'sea', '大海', '/siː/'),
      w('rainbow', '🌈', 'rainbow', '彩虹', '/ˈreɪnbəʊ/'),
    ],
  },
]

export const allNouns = nounCategories.flatMap(c => c.words.map(x => ({ ...x, category: c.name, categoryId: c.id })))

const s = (id, scene, emoji, en, zh) => ({ id, scene, emoji, en, zh })

export const sceneGroups = [
  {
    id: 'greeting', name: '打招呼', emoji: '👋',
    sentences: [
      s('g1', '打招呼', '👋', 'Hello!', '你好！'),
      s('g2', '打招呼', '☀️', 'Good morning!', '早上好！'),
      s('g3', '打招呼', '🌙', 'Good night!', '晚安！'),
      s('g4', '打招呼', '😊', 'How are you?', '你好吗？'),
      s('g5', '打招呼', '👍', "I'm fine, thank you.", '我很好，谢谢你。'),
      s('g6', '打招呼', '👋', 'Goodbye!', '再见！'),
    ],
  },
  {
    id: 'aboutme', name: '介绍自己', emoji: '🧒',
    sentences: [
      s('m1', '介绍自己', '🗣️', 'My name is Lily.', '我的名字叫莉莉。'),
      s('m2', '介绍自己', '🎂', 'I am six years old.', '我六岁了。'),
      s('m3', '介绍自己', '🍎', 'I like apples.', '我喜欢苹果。'),
      s('m4', '介绍自己', '👩', 'This is my mom.', '这是我的妈妈。'),
      s('m5', '介绍自己', '🐶', 'I have a little dog.', '我有一只小狗。'),
    ],
  },
  {
    id: 'school', name: '在学校', emoji: '🏫',
    sentences: [
      s('sc1', '在学校', '👩‍🏫', 'Good morning, teacher!', '老师早上好！'),
      s('sc2', '在学校', '📖', 'Open your book, please.', '请打开你的书。'),
      s('sc3', '在学校', '✏️', 'I have a pencil.', '我有一支铅笔。'),
      s('sc4', '在学校', '🪑', 'Sit down, please.', '请坐下。'),
      s('sc5', '在学校', '🤝', "Let's play together!", '我们一起玩吧！'),
    ],
  },
  {
    id: 'food', name: '在餐厅', emoji: '🍽️',
    sentences: [
      s('f1', '在餐厅', '😋', 'I am hungry.', '我饿了。'),
      s('f2', '在餐厅', '🥛', 'I would like some milk, please.', '我想要一些牛奶，谢谢。'),
      s('f3', '在餐厅', '🍎', 'Can I have an apple?', '我可以吃一个苹果吗？'),
      s('f4', '在餐厅', '😍', 'It is very yummy!', '它非常好吃！'),
      s('f5', '在餐厅', '🙏', 'Thank you for the food.', '谢谢你的食物。'),
    ],
  },
  {
    id: 'park', name: '在公园', emoji: '🌳',
    sentences: [
      s('p1', '在公园', '🏞️', "Let's go to the park.", '我们去公园吧。'),
      s('p2', '在公园', '🐦', 'Look at the birds!', '看那些小鸟！'),
      s('p3', '在公园', '🌸', 'The flowers are beautiful.', '这些花很漂亮。'),
      s('p4', '在公园', '🌳', 'I can see a big tree.', '我能看见一棵大树。'),
      s('p5', '在公园', '🚲', 'I can ride a bike.', '我会骑自行车。'),
    ],
  },
  {
    id: 'zoo', name: '在动物园', emoji: '🦁',
    sentences: [
      s('z1', '在动物园', '🐼', 'Look at the panda!', '看那只熊猫！'),
      s('z2', '在动物园', '🐘', 'The elephant is big.', '大象很大。'),
      s('z3', '在动物园', '🐵', 'The monkey is funny.', '猴子很有趣。'),
      s('z4', '在动物园', '🐯', 'I like tigers.', '我喜欢老虎。'),
      s('z5', '在动物园', '❓', 'What is that?', '那是什么？'),
    ],
  },
  {
    id: 'shop', name: '去购物', emoji: '🛍️',
    sentences: [
      s('sh1', '去购物', '🏷️', 'How much is it?', '这个多少钱？'),
      s('sh2', '去购物', '🧸', 'I want this toy.', '我想要这个玩具。'),
      s('sh3', '去购物', '📦', 'It is too big.', '它太大了。'),
      s('sh4', '去购物', '🤝', 'Here you are.', '给你。'),
      s('sh5', '去购物', '😊', 'Thank you very much.', '非常感谢你。'),
    ],
  },
  {
    id: 'colors', name: '颜色和大小', emoji: '🎨',
    sentences: [
      s('c1', '颜色和大小', '🍎', 'The apple is red.', '苹果是红色的。'),
      s('c2', '颜色和大小', '🌤️', 'The sky is blue.', '天空是蓝色的。'),
      s('c3', '颜色和大小', '⚽', 'This is a big ball.', '这是一个大球。'),
      s('c4', '颜色和大小', '🐱', 'That is a small cat.', '那是一只小猫。'),
      s('c5', '颜色和大小', '🌼', 'I like yellow flowers.', '我喜欢黄色的花。'),
    ],
  },
  {
    id: 'day', name: '我的一天', emoji: '⏰',
    sentences: [
      s('d1', '我的一天', '🌅', 'I get up at seven.', '我七点起床。'),
      s('d2', '我的一天', '🧼', 'I wash my hands.', '我洗手。'),
      s('d3', '我的一天', '🍚', 'It is time to eat.', '该吃饭啦。'),
      s('d4', '我的一天', '🛏️', 'I go to bed at nine.', '我九点上床睡觉。'),
      s('d5', '我的一天', '💖', 'I love my family.', '我爱我的家人。'),
    ],
  },
  {
    id: 'manners', name: '天气与礼貌', emoji: '☀️',
    sentences: [
      s('w1', '天气与礼貌', '☀️', 'It is sunny today.', '今天是晴天。'),
      s('w2', '天气与礼貌', '🌧️', 'It is raining.', '正在下雨。'),
      s('w3', '天气与礼貌', '🙋', 'Excuse me.', '打扰一下。'),
      s('w4', '天气与礼貌', '🤲', 'Please help me.', '请帮帮我。'),
      s('w5', '天气与礼貌', '😊', "You're welcome.", '不客气。'),
      s('w6', '天气与礼貌', '🙏', "I'm sorry.", '对不起。'),
    ],
  },
]

export const allSentences = sceneGroups.flatMap(g => g.sentences)
