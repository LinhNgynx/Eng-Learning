import { Lesson } from './types';

export const LESSONS: Lesson[] = [
  // UNIT 1
  {
    id: 'l1',
    title: 'Unit 1: Round the Clock',
    topic: 'daily life',
    grammarFocus: 'Present Simple vs. Present Continuous',
    grammarExplanation: 'Use Present Simple for habits/routines (always, usually) and Present Continuous for actions happening now or temporary situations.',
    vocab: [
      { id: 'v1', word: 'Daily routine', meaning: 'The things you do every day', example: 'My daily routine starts at 6 AM.', translation: 'Thói quen hàng ngày' },
      { id: 'v2', word: 'Household chores', meaning: 'Work done to keep a house clean', example: 'I hate doing household chores like sweeping.', translation: 'Việc nhà' },
      { id: 'v3', word: 'Take a nap', meaning: 'Sleep for a short time during the day', example: 'My dad takes a nap after lunch.', translation: 'Ngủ trưa' },
      { id: 'v4', word: 'Catch the bus', meaning: 'Get on the bus to go somewhere', example: 'She runs to catch the bus every morning.', translation: 'Bắt xe buýt' },
      { id: 'v5', word: 'Messy', meaning: 'Not clean or tidy', example: 'Your room is so messy!', translation: 'Bừa bộn' },
      { id: 'v6', word: 'Feed the cat', meaning: 'Give food to a pet', example: 'Don\'t forget to feed the cat.', translation: 'Cho mèo ăn' },
    ],
    story: {
      english: [
        "My daily routine is very busy.",
        "I always catch the bus to school at 7 AM.",
        "In the afternoon, I help my mom with household chores.",
        "My brother is messy, so he is cleaning his room now.",
        "Usually, I take a nap before doing homework.",
        "Right now, I am feeding the cat."
      ],
      translation: [
        "Thói quen hàng ngày của tôi rất bận rộn.",
        "Tôi luôn bắt xe buýt đi học lúc 7 giờ sáng.",
        "Vào buổi chiều, tôi giúp mẹ làm việc nhà.",
        "Anh trai tôi rất bừa bộn, nên anh ấy đang dọn phòng ngay bây giờ.",
        "Thông thường, tôi ngủ trưa trước khi làm bài tập.",
        "Ngay lúc này, tôi đang cho mèo ăn."
      ]
    },
    grammarExercises: [
      {
        id: 'ge1',
        type: 'choice',
        question: 'Listen! The baby ___ (cry).',
        vietnameseQuestion: 'Nghe kìa! Em bé ___ (đang khóc).',
        options: ['cries', 'is crying', 'cry'],
        correctAnswer: 'is crying'
      },
      {
        id: 'ge2',
        type: 'fill',
        question: 'He ___ (usually/play) football on Sundays.',
        vietnameseQuestion: 'Anh ấy ___ (thường chơi) bóng đá vào Chủ Nhật.',
        correctAnswer: 'usually plays'
      }
    ],
    rearrangeExercises: [
      { id: 'r1', correct: 'I catch the bus', translation: 'Tôi bắt xe buýt' },
      { id: 'r2', correct: 'She takes a nap', translation: 'Cô ấy ngủ trưa' },
      { id: 'r3', correct: 'Doing household chores', translation: 'Làm việc nhà' }
    ]
  },

  // UNIT 2
  {
    id: 'l2',
    title: 'Unit 2: Entertainment',
    topic: 'entertainment',
    grammarFocus: 'Past Simple vs. Past Continuous',
    grammarExplanation: 'Use Past Simple for finished actions. Use Past Continuous for actions that were in progress at a specific time in the past.',
    vocab: [
      { id: 'v7', word: 'Exhibition', meaning: 'A public display of art/items', example: 'We visited a photography exhibition.', translation: 'Triển lãm' },
      { id: 'v8', word: 'Performance', meaning: 'An act of staging a play/concert', example: 'The band gave a great performance.', translation: 'Buổi biểu diễn' },
      { id: 'v9', word: 'Water puppet', meaning: 'Traditional Vietnamese puppetry', example: 'Water puppet shows are unique to Vietnam.', translation: 'Múa rối nước' },
      { id: 'v10', word: 'Audience', meaning: 'People watching a show', example: 'The audience clapped loudly.', translation: 'Khán giả' },
      { id: 'v11', word: 'Heritage', meaning: 'Valued traditions from the past', example: 'Folk music is our cultural heritage.', translation: 'Di sản' },
      { id: 'v12', word: 'Atmosphere', meaning: 'The feeling of a place', example: 'The festival had a lively atmosphere.', translation: 'Bầu không khí' },
    ],
    story: {
      english: [
        "Yesterday, I went to a local art exhibition.",
        "While I was looking at a painting, I met my teacher.",
        "Later, we watched a water puppet performance.",
        "The audience was clapping when the show ended.",
        "It was a great way to learn about our heritage.",
        "The atmosphere was exciting and fun."
      ],
      translation: [
        "Hôm qua, tôi đã đi đến một triển lãm nghệ thuật địa phương.",
        "Trong khi tôi đang xem một bức tranh, tôi đã gặp giáo viên của mình.",
        "Sau đó, chúng tôi xem một buổi biểu diễn múa rối nước.",
        "Khán giả đang vỗ tay khi buổi biểu diễn kết thúc.",
        "Đó là một cách tuyệt vời để tìm hiểu về di sản của chúng ta.",
        "Bầu không khí thật sôi động và vui vẻ."
      ]
    },
    grammarExercises: [
      {
        id: 'ge3',
        type: 'choice',
        question: 'I ___ dinner when the phone rang.',
        vietnameseQuestion: 'Tôi ___ bữa tối thì điện thoại reo.',
        options: ['cooked', 'was cooking', 'cooking'],
        correctAnswer: 'was cooking'
      },
      {
        id: 'ge4',
        type: 'fill',
        question: 'We ___ (go) to the cinema last night.',
        vietnameseQuestion: 'Chúng tôi ___ (đã đi) đến rạp chiếu phim tối qua.',
        correctAnswer: 'went'
      }
    ],
    rearrangeExercises: [
      { id: 'r4', correct: 'Watch a performance', translation: 'Xem một buổi biểu diễn' },
      { id: 'r5', correct: 'Visit an exhibition', translation: 'Tham quan triển lãm' },
      { id: 'r6', correct: 'The audience clapped', translation: 'Khán giả đã vỗ tay' }
    ]
  },

  // UNIT 3
  {
    id: 'l3',
    title: 'Unit 3: Community Services',
    topic: 'community',
    grammarFocus: 'Present Perfect & Past Simple',
    grammarExplanation: 'Use Present Perfect for past actions with a result in the present (or indefinite time). Use Past Simple for actions at a specific time.',
    vocab: [
      { id: 'v13', word: 'Volunteer', meaning: 'Work without pay to help', example: 'I volunteer at the local shelter.', translation: 'Tình nguyện' },
      { id: 'v14', word: 'Donate', meaning: 'Give money or goods to help', example: 'We donated books to the library.', translation: 'Quyên góp' },
      { id: 'v15', word: 'Charity', meaning: 'Organization helping the needy', example: 'All money goes to a local charity.', translation: 'Tổ chức từ thiện' },
      { id: 'v16', word: 'Fundraising', meaning: 'Collecting money for a cause', example: 'The fundraising event was successful.', translation: 'Gây quỹ' },
      { id: 'v17', word: 'Homeless', meaning: 'People without a place to live', example: 'They provide food for homeless people.', translation: 'Vô gia cư' },
      { id: 'v18', word: 'Community', meaning: 'People living in one area', example: 'We should help our local community.', translation: 'Cộng đồng' },
    ],
    story: {
      english: [
        "I have volunteered for this charity for two years.",
        "Last month, we organized a fundraising event.",
        "We have donated many clothes to homeless people.",
        "I visited the orphanage yesterday.",
        "Helping the community makes me feel happy.",
        "Have you ever done volunteer work?"
      ],
      translation: [
        "Tôi đã làm tình nguyện cho tổ chức từ thiện này được hai năm.",
        "Tháng trước, chúng tôi đã tổ chức một sự kiện gây quỹ.",
        "Chúng tôi đã quyên góp nhiều quần áo cho người vô gia cư.",
        "Tôi đã thăm trại trẻ mồ côi ngày hôm qua.",
        "Giúp đỡ cộng đồng làm tôi cảm thấy hạnh phúc.",
        "Bạn đã bao giờ làm công việc tình nguyện chưa?"
      ]
    },
    grammarExercises: [
      {
        id: 'ge5',
        type: 'choice',
        question: 'She ___ to the charity event yesterday.',
        vietnameseQuestion: 'Cô ấy ___ đến sự kiện từ thiện hôm qua.',
        options: ['has gone', 'went', 'goes'],
        correctAnswer: 'went'
      },
      {
        id: 'ge6',
        type: 'fill',
        question: 'We ___ (collect) rubbish in the park many times.',
        vietnameseQuestion: 'Chúng tôi ___ (đã thu gom) rác trong công viên nhiều lần rồi.',
        correctAnswer: 'have collected'
      }
    ],
    rearrangeExercises: [
      { id: 'r7', correct: 'Donate to charity', translation: 'Quyên góp từ thiện' },
      { id: 'r8', correct: 'Help homeless people', translation: 'Giúp người vô gia cư' },
      { id: 'r9', correct: 'Organize a fundraising', translation: 'Tổ chức gây quỹ' }
    ]
  },

  // UNIT 4
  {
    id: 'l4',
    title: 'Unit 4: Gender Equality',
    topic: 'society',
    grammarFocus: 'Passive Voice (Modals)',
    grammarExplanation: 'Use Passive Voice when the action is more important than the doer. Structure: Modal + be + V3/ed (e.g., should be treated).',
    vocab: [
      { id: 'v19', word: 'Equal', meaning: 'The same in status/rights', example: 'Men and women should be equal.', translation: 'Bình đẳng' },
      { id: 'v20', word: 'Opportunity', meaning: 'A chance to do something', example: 'Equal job opportunities for everyone.', translation: 'Cơ hội' },
      { id: 'v21', word: 'Discrimination', meaning: 'Unfair treatment', example: 'We must stop gender discrimination.', translation: 'Sự phân biệt đối xử' },
      { id: 'v22', word: 'Eliminate', meaning: 'To remove or get rid of', example: 'We want to eliminate poverty.', translation: 'Xóa bỏ' },
      { id: 'v23', word: 'Right', meaning: 'Something you are allowed to do', example: 'Education is a human right.', translation: 'Quyền' },
      { id: 'v24', word: 'Gender', meaning: 'Male or female', example: 'Gender should not limit your dreams.', translation: 'Giới tính' },
    ],
    story: {
      english: [
        "Men and women should be treated equally.",
        "Discrimination must be eliminated in workplaces.",
        "Everyone should be given the same opportunities.",
        "Women's rights have been improved recently.",
        "Jobs should not be limited by gender.",
        "A fair society can be created by us."
      ],
      translation: [
        "Nam và nữ nên được đối xử bình đẳng.",
        "Sự phân biệt đối xử phải bị xóa bỏ tại nơi làm việc.",
        "Mọi người nên được trao những cơ hội giống nhau.",
        "Quyền phụ nữ đã được cải thiện gần đây.",
        "Công việc không nên bị giới hạn bởi giới tính.",
        "Một xã hội công bằng có thể được tạo ra bởi chúng ta."
      ]
    },
    grammarExercises: [
      {
        id: 'ge7',
        type: 'choice',
        question: 'The rule ___ by everyone.',
        vietnameseQuestion: 'Quy tắc ___ bởi mọi người.',
        options: ['should follow', 'should be followed', 'followed'],
        correctAnswer: 'should be followed'
      },
      {
        id: 'ge8',
        type: 'fill',
        question: 'The problem can ___ (solve) easily.',
        vietnameseQuestion: 'Vấn đề có thể ___ (được giải quyết) dễ dàng.',
        correctAnswer: 'be solved'
      }
    ],
    rearrangeExercises: [
      { id: 'r10', correct: 'Eliminate discrimination', translation: 'Xóa bỏ phân biệt đối xử' },
      { id: 'r11', correct: 'Equal opportunities', translation: 'Cơ hội bình đẳng' },
      { id: 'r12', correct: 'Gender equality', translation: 'Bình đẳng giới' }
    ]
  },

  // UNIT 5
  {
    id: 'l5',
    title: 'Unit 5: The Environment',
    topic: 'environment',
    grammarFocus: 'Relative Clauses',
    grammarExplanation: 'Use "Who" for people, "Which" for things, and "That" for both. Relative clauses give more info about a noun.',
    vocab: [
      { id: 'v25', word: 'Pollution', meaning: 'Damage to air/water', example: 'Air pollution is a big problem.', translation: 'Sự ô nhiễm' },
      { id: 'v26', word: 'Global warming', meaning: 'Earth getting hotter', example: 'Global warming causes ice to melt.', translation: 'Sự nóng lên toàn cầu' },
      { id: 'v27', word: 'Endangered', meaning: 'Animals at risk of dying out', example: 'Tigers are endangered animals.', translation: 'Có nguy cơ tuyệt chủng' },
      { id: 'v28', word: 'Protect', meaning: 'Keep safe from harm', example: 'We must protect the forests.', translation: 'Bảo vệ' },
      { id: 'v29', word: 'Waste', meaning: 'Unwanted materials', example: 'Plastic waste harms the ocean.', translation: 'Rác thải' },
      { id: 'v30', word: 'Renewable', meaning: 'Can be replaced naturally', example: 'Solar power is renewable energy.', translation: 'Có thể tái tạo' },
    ],
    story: {
      english: [
        "The factory which pollutes the river should close.",
        "People who care about nature recycle plastic.",
        "Animals that lose their homes are endangered.",
        "This is the solution which can stop global warming.",
        "I like energy which is renewable and clean.",
        "The student who planted that tree is my friend."
      ],
      translation: [
        "Cái nhà máy mà làm ô nhiễm dòng sông nên đóng cửa.",
        "Những người mà quan tâm đến thiên nhiên thì tái chế nhựa.",
        "Những động vật mà mất nhà ở thì có nguy cơ tuyệt chủng.",
        "Đây là giải pháp cái mà có thể ngăn chặn nóng lên toàn cầu.",
        "Tôi thích năng lượng cái mà có thể tái tạo và sạch.",
        "Học sinh người mà đã trồng cái cây đó là bạn tôi."
      ]
    },
    grammarExercises: [
      {
        id: 'ge9',
        type: 'choice',
        question: 'This is the boy ___ saved the dog.',
        vietnameseQuestion: 'Đây là cậu bé ___ đã cứu con chó.',
        options: ['which', 'who', 'where'],
        correctAnswer: 'who'
      },
      {
        id: 'ge10',
        type: 'fill',
        question: 'I saw a film ___ (be) about wild animals.',
        vietnameseQuestion: 'Tôi đã xem một bộ phim ___ (thì) về động vật hoang dã.',
        correctAnswer: 'which was'
      }
    ],
    rearrangeExercises: [
      { id: 'r13', correct: 'Protect the environment', translation: 'Bảo vệ môi trường' },
      { id: 'r14', correct: 'Reduce plastic waste', translation: 'Giảm rác thải nhựa' },
      { id: 'r15', correct: 'Endangered species', translation: 'Các loài có nguy cơ tuyệt chủng' }
    ]
  },

  // UNIT 6
  {
    id: 'l6',
    title: 'Unit 6: Eco-tourism',
    topic: 'travel',
    grammarFocus: 'Conditionals Type 1 & 2',
    grammarExplanation: 'Type 1 (Real): If + Pres, Will + Verb. Type 2 (Unreal): If + Past, Would + Verb.',
    vocab: [
      { id: 'v31', word: 'Destination', meaning: 'Place you travel to', example: 'Vietnam is a popular destination.', translation: 'Điểm đến' },
      { id: 'v32', word: 'Ecosystem', meaning: 'Plants/animals in an area', example: 'Tourism affects the local ecosystem.', translation: 'Hệ sinh thái' },
      { id: 'v33', word: 'Sustainable', meaning: 'Able to last long without damage', example: 'We need sustainable tourism.', translation: 'Bền vững' },
      { id: 'v34', word: 'Explore', meaning: 'Travel to learn about a place', example: 'Let\'s explore the cave.', translation: 'Khám phá' },
      { id: 'v35', word: 'Local', meaning: 'Belonging to a particular area', example: 'Buy local food to help villagers.', translation: 'Địa phương' },
      { id: 'v36', word: 'Respect', meaning: 'Treat with care', example: 'Visitors must respect the culture.', translation: 'Tôn trọng' },
    ],
    story: {
      english: [
        "If we travel responsibly, we will protect nature.",
        "If I had more money, I would visit the Amazon.",
        "We will damage the ecosystem if we litter.",
        "If you respected the locals, they would be happy.",
        "Sustainable tourism will grow if we choose wisely.",
        "If I were you, I would book an eco-tour."
      ],
      translation: [
        "Nếu chúng ta du lịch có trách nhiệm, chúng ta sẽ bảo vệ thiên nhiên.",
        "Nếu tôi có nhiều tiền hơn, tôi sẽ thăm rừng Amazon.",
        "Chúng ta sẽ làm hại hệ sinh thái nếu chúng ta xả rác.",
        "Nếu bạn tôn trọng người dân địa phương, họ sẽ vui lòng.",
        "Du lịch bền vững sẽ phát triển nếu chúng ta chọn lựa khôn ngoan.",
        "Nếu tôi là bạn, tôi sẽ đặt một chuyến du lịch sinh thái."
      ]
    },
    grammarExercises: [
      {
        id: 'ge11',
        type: 'choice',
        question: 'If it rains, we ___ at home.',
        vietnameseQuestion: 'Nếu trời mưa, chúng tôi ___ ở nhà.',
        options: ['stay', 'will stay', 'stayed'],
        correctAnswer: 'will stay'
      },
      {
        id: 'ge12',
        type: 'fill',
        question: 'If I ___ (be) a bird, I would fly.',
        vietnameseQuestion: 'Nếu tôi ___ (là) một con chim, tôi sẽ bay.',
        correctAnswer: 'were'
      }
    ],
    rearrangeExercises: [
      { id: 'r16', correct: 'Sustainable tourism', translation: 'Du lịch bền vững' },
      { id: 'r17', correct: 'Respect local culture', translation: 'Tôn trọng văn hóa địa phương' },
      { id: 'r18', correct: 'Explore nature', translation: 'Khám phá thiên nhiên' }
    ]
  },

  // UNIT 7
  {
    id: 'l7',
    title: 'Unit 7: New Ways to Learn',
    topic: 'education',
    grammarFocus: 'Comparatives and Superlatives',
    grammarExplanation: 'Use -er/more for comparing two things (faster, more modern). Use -est/most for the best of a group (fastest, most modern).',
    vocab: [
      { id: 'v37', word: 'Device', meaning: 'Electronic tool', example: 'Tablets are useful learning devices.', translation: 'Thiết bị' },
      { id: 'v38', word: 'Digital', meaning: 'Using computer technology', example: 'Digital lessons are popular.', translation: 'Kỹ thuật số' },
      { id: 'v39', word: 'Access', meaning: 'Ability to enter or use', example: 'Students need access to the internet.', translation: 'Tiếp cận/Truy cập' },
      { id: 'v40', word: 'Online', meaning: 'Connected to the internet', example: 'I take an online course.', translation: 'Trực tuyến' },
      { id: 'v41', word: 'Effective', meaning: 'Successful result', example: 'This new method is very effective.', translation: 'Hiệu quả' },
      { id: 'v42', word: 'Screen', meaning: 'Flat surface of a TV/phone', example: 'Don\'t look at the screen too long.', translation: 'Màn hình' },
    ],
    story: {
      english: [
        "Online learning is more convenient than traditional classes.",
        "This is the most effective way to study English.",
        "Laptops are heavier than tablets.",
        "Digital devices make learning faster and easier.",
        "Who is the smartest student in your class?",
        "Accessing information is easier than before."
      ],
      translation: [
        "Học trực tuyến thì tiện lợi hơn các lớp học truyền thống.",
        "Đây là cách hiệu quả nhất để học tiếng Anh.",
        "Máy tính xách tay thì nặng hơn máy tính bảng.",
        "Các thiết bị kỹ thuật số làm việc học nhanh hơn và dễ hơn.",
        "Ai là học sinh thông minh nhất trong lớp bạn?",
        "Việc truy cập thông tin thì dễ dàng hơn trước đây."
      ]
    },
    grammarExercises: [
      {
        id: 'ge13',
        type: 'choice',
        question: 'This book is ___ than that one.',
        vietnameseQuestion: 'Cuốn sách này ___ hơn cuốn kia.',
        options: ['good', 'better', 'best'],
        correctAnswer: 'better'
      },
      {
        id: 'ge14',
        type: 'fill',
        question: 'She is the ___ (happy) girl in the world.',
        vietnameseQuestion: 'Cô ấy là cô gái ___ (hạnh phúc nhất) trên thế giới.',
        correctAnswer: 'happiest'
      }
    ],
    rearrangeExercises: [
      { id: 'r19', correct: 'More effective than', translation: 'Hiệu quả hơn là' },
      { id: 'r20', correct: 'Electronic devices', translation: 'Thiết bị điện tử' },
      { id: 'r21', correct: 'Online learning', translation: 'Học trực tuyến' }
    ]
  },

  // UNIT 8
  {
    id: 'l8',
    title: 'Unit 8: Technology and Inventions',
    topic: 'technology',
    grammarFocus: 'Reported Speech',
    grammarExplanation: 'Used to say what someone else said. Changes tenses back one step (Present -> Past, Will -> Would).',
    vocab: [
      { id: 'v43', word: 'Invention', meaning: 'Something new created', example: 'The lightbulb is a great invention.', translation: 'Phát minh' },
      { id: 'v44', word: 'Artificial Intelligence', meaning: 'Computer smarts (AI)', example: 'AI will change our future.', translation: 'Trí tuệ nhân tạo' },
      { id: 'v45', word: 'Robot', meaning: 'Machine that moves', example: 'Robots can help with cleaning.', translation: 'Người máy' },
      { id: 'v46', word: 'Application', meaning: 'Software app', example: 'This application is free to download.', translation: 'Ứng dụng' },
      { id: 'v47', word: 'Develop', meaning: 'To grow or create', example: 'Scientists develop new technology.', translation: 'Phát triển' },
      { id: 'v48', word: 'Benefit', meaning: 'A good effect', example: 'Technology brings many benefits.', translation: 'Lợi ích' },
    ],
    story: {
      english: [
        "He said that he loved his new robot.",
        "The scientist said that AI would help humans.",
        "She told me that she was using a new application.",
        "They said they had invented a flying car.",
        "He asked if I liked technology.",
        "We said that inventions changed the world."
      ],
      translation: [
        "Anh ấy nói rằng anh ấy yêu con robot mới của mình.",
        "Nhà khoa học nói rằng AI sẽ giúp đỡ con người.",
        "Cô ấy bảo tôi rằng cô ấy đang sử dụng một ứng dụng mới.",
        "Họ nói rằng họ đã phát minh ra một chiếc ô tô bay.",
        "Anh ấy hỏi liệu tôi có thích công nghệ không.",
        "Chúng tôi nói rằng các phát minh đã thay đổi thế giới."
      ]
    },
    grammarExercises: [
      {
        id: 'ge15',
        type: 'choice',
        question: 'He said he ___ busy then.',
        vietnameseQuestion: 'Anh ấy nói anh ấy ___ bận rộn lúc đó.',
        options: ['is', 'was', 'were'],
        correctAnswer: 'was'
      },
      {
        id: 'ge16',
        type: 'fill',
        question: 'She said she ___ (will) buy a new phone.',
        vietnameseQuestion: 'Cô ấy nói cô ấy ___ (sẽ) mua một chiếc điện thoại mới.',
        correctAnswer: 'would'
      }
    ],
    rearrangeExercises: [
      { id: 'r22', correct: 'Artificial Intelligence', translation: 'Trí tuệ nhân tạo' },
      { id: 'r23', correct: 'He said that', translation: 'Anh ấy nói rằng' },
      { id: 'r24', correct: 'Useful inventions', translation: 'Những phát minh hữu ích' }
    ]
  }
];