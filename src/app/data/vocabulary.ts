export interface Vocabulary {
  id: number;
  word: string;
  pronunciation: string;
  partOfSpeech: string;
  meaning: string;
  example: string;
  exampleTranslation: string;
}

export interface Unit {
  id: number;
  title: string;
  topic: string;
  description: string;
  vocabulary: Vocabulary[];
}

export const units: Unit[] = [
  {
    id: 1,
    title: 'Unit 1: Family Life',
    topic: 'Cuộc sống gia đình',
    description: 'Từ vựng về các hoạt động và trách nhiệm trong gia đình',
    vocabulary: [
      {
        id: 1,
        word: 'household chores',
        pronunciation: '/ˈhaʊshəʊld tʃɔːz/',
        partOfSpeech: 'noun phrase',
        meaning: 'công việc nhà',
        example: 'Children should help their parents with household chores.',
        exampleTranslation: 'Trẻ em nên giúp bố mẹ làm việc nhà.'
      },
      {
        id: 2,
        word: 'split',
        pronunciation: '/splɪt/',
        partOfSpeech: 'verb',
        meaning: 'chia, phân chia',
        example: 'We split the household chores equally in my family.',
        exampleTranslation: 'Chúng tôi phân chia công việc nhà một cách bình đẳng trong gia đình.'
      },
      {
        id: 3,
        word: 'responsibility',
        pronunciation: '/rɪˌspɒnsəˈbɪləti/',
        partOfSpeech: 'noun',
        meaning: 'trách nhiệm',
        example: 'Taking care of younger siblings is an important responsibility.',
        exampleTranslation: 'Chăm sóc em nhỏ là một trách nhiệm quan trọng.'
      },
      {
        id: 4,
        word: 'homemaker',
        pronunciation: '/ˈhəʊmmeɪkə(r)/',
        partOfSpeech: 'noun',
        meaning: 'người nội trợ',
        example: 'My mother is a homemaker and takes care of our family.',
        exampleTranslation: 'Mẹ tôi là người nội trợ và chăm sóc gia đình.'
      },
      {
        id: 5,
        word: 'breadwinner',
        pronunciation: '/ˈbredwɪnə(r)/',
        partOfSpeech: 'noun',
        meaning: 'trụ cột gia đình (người kiếm tiền)',
        example: 'My father is the main breadwinner in our family.',
        exampleTranslation: 'Bố tôi là trụ cột chính trong gia đình chúng tôi.'
      },
      {
        id: 6,
        word: 'groceries',
        pronunciation: '/ˈɡrəʊsəriz/',
        partOfSpeech: 'noun',
        meaning: 'thực phẩm, đồ tạp hóa',
        example: 'I help my mom put away the groceries after shopping.',
        exampleTranslation: 'Tôi giúp mẹ cất đồ tạp hóa sau khi mua sắm.'
      },
      {
        id: 7,
        word: 'laundry',
        pronunciation: '/ˈlɔːndri/',
        partOfSpeech: 'noun',
        meaning: 'quần áo giặt là, việc giặt giũ',
        example: 'I usually do the laundry on Saturdays.',
        exampleTranslation: 'Tôi thường giặt quần áo vào thứ Bảy.'
      },
      {
        id: 8,
        word: 'heavy lifting',
        pronunciation: '/ˌhevi ˈlɪftɪŋ/',
        partOfSpeech: 'noun phrase',
        meaning: 'việc khiêng vác nặng',
        example: 'My dad does all the heavy lifting at home.',
        exampleTranslation: 'Bố tôi làm tất cả việc khiêng vác nặng ở nhà.'
      },
      {
        id: 9,
        word: 'washing-up',
        pronunciation: '/ˈwɒʃɪŋ ʌp/',
        partOfSpeech: 'noun',
        meaning: 'rửa bát, rửa chén',
        example: 'After dinner, I do the washing-up.',
        exampleTranslation: 'Sau bữa tối, tôi rửa bát.'
      },
      {
        id: 10,
        word: 'lay the table',
        pronunciation: '/leɪ ðə ˈteɪbl/',
        partOfSpeech: 'verb phrase',
        meaning: 'dọn bàn ăn',
        example: 'My sister lays the table before each meal.',
        exampleTranslation: 'Em gái tôi dọn bàn ăn trước mỗi bữa.'
      },
      {
        id: 11,
        word: 'vacuum',
        pronunciation: '/ˈvækjuːm/',
        partOfSpeech: 'verb',
        meaning: 'hút bụi',
        example: 'She vacuums the living room every day.',
        exampleTranslation: 'Cô ấy hút bụi phòng khách mỗi ngày.'
      },
      {
        id: 12,
        word: 'mop',
        pronunciation: '/mɒp/',
        partOfSpeech: 'verb',
        meaning: 'lau nhà',
        example: 'I mop the floor twice a week.',
        exampleTranslation: 'Tôi lau nhà hai lần một tuần.'
      },
      {
        id: 13,
        word: 'sweep',
        pronunciation: '/swiːp/',
        partOfSpeech: 'verb',
        meaning: 'quét nhà',
        example: 'He sweeps the yard every morning.',
        exampleTranslation: 'Anh ấy quét sân mỗi sáng.'
      },
      {
        id: 14,
        word: 'dust',
        pronunciation: '/dʌst/',
        partOfSpeech: 'verb',
        meaning: 'lau bụi',
        example: 'I need to dust the furniture today.',
        exampleTranslation: 'Tôi cần lau bụi đồ đạc hôm nay.'
      },
      {
        id: 15,
        word: 'iron',
        pronunciation: '/ˈaɪən/',
        partOfSpeech: 'verb',
        meaning: 'là, ủi quần áo',
        example: 'My mom irons our clothes every weekend.',
        exampleTranslation: 'Mẹ tôi ủi quần áo của chúng tôi mỗi cuối tuần.'
      },
      {
        id: 16,
        word: 'rubbish',
        pronunciation: '/ˈrʌbɪʃ/',
        partOfSpeech: 'noun',
        meaning: 'rác',
        example: 'Taking out the rubbish is my responsibility.',
        exampleTranslation: 'Đổ rác là trách nhiệm của tôi.'
      },
      {
        id: 17,
        word: 'contribute',
        pronunciation: '/kənˈtrɪbjuːt/',
        partOfSpeech: 'verb',
        meaning: 'đóng góp',
        example: 'Everyone should contribute to keeping the house clean.',
        exampleTranslation: 'Mọi người nên đóng góp để giữ nhà cửa sạch sẽ.'
      },
      {
        id: 18,
        word: 'divide',
        pronunciation: '/dɪˈvaɪd/',
        partOfSpeech: 'verb',
        meaning: 'chia, phân chia',
        example: 'We need to divide the household tasks equally.',
        exampleTranslation: 'Chúng ta cần phân chia công việc nhà một cách bình đẳng.'
      },
      {
        id: 19,
        word: 'handle',
        pronunciation: '/ˈhændl/',
        partOfSpeech: 'verb',
        meaning: 'xử lý, đảm nhận',
        example: 'My brother handles all the technical issues at home.',
        exampleTranslation: 'Anh trai tôi xử lý mọi vấn đề kỹ thuật ở nhà.'
      },
      {
        id: 20,
        word: 'equally',
        pronunciation: '/ˈiːkwəli/',
        partOfSpeech: 'adverb',
        meaning: 'một cách bình đẳng',
        example: 'Housework should be shared equally among family members.',
        exampleTranslation: 'Công việc nhà nên được chia sẻ bình đẳng giữa các thành viên gia đình.'
      },
      {
        id: 21,
        word: 'nuclear family',
        pronunciation: '/ˌnjuːkliə ˈfæməli/',
        partOfSpeech: 'noun phrase',
        meaning: 'gia đình hạt nhân (bố mẹ và con)',
        example: 'I live in a nuclear family with my parents and sister.',
        exampleTranslation: 'Tôi sống trong một gia đình hạt nhân với bố mẹ và em gái.'
      },
      {
        id: 22,
        word: 'extended family',
        pronunciation: '/ɪkˌstendɪd ˈfæməli/',
        partOfSpeech: 'noun phrase',
        meaning: 'đại gia đình (nhiều thế hệ)',
        example: 'In an extended family, grandparents live with their children.',
        exampleTranslation: 'Trong một đại gia đình, ông bà sống cùng con cháu.'
      },
      {
        id: 23,
        word: 'balance',
        pronunciation: '/ˈbæləns/',
        partOfSpeech: 'verb/noun',
        meaning: 'cân bằng',
        example: 'It is important to balance work and family life.',
        exampleTranslation: 'Điều quan trọng là cân bằng giữa công việc và cuộc sống gia đình.'
      },
      {
        id: 24,
        word: 'strengthen',
        pronunciation: '/ˈstreŋθn/',
        partOfSpeech: 'verb',
        meaning: 'củng cố, tăng cường',
        example: 'Doing chores together strengthens family bonds.',
        exampleTranslation: 'Làm việc nhà cùng nhau củng cố mối quan hệ gia đình.'
      },
      {
        id: 25,
        word: 'create',
        pronunciation: '/kriˈeɪt/',
        partOfSpeech: 'verb',
        meaning: 'tạo ra',
        example: 'Sharing housework creates a happy family atmosphere.',
        exampleTranslation: 'Chia sẻ công việc nhà tạo ra không khí gia đình hạnh phúc.'
      },
      {
        id: 26,
        word: 'prepare',
        pronunciation: '/prɪˈpeə(r)/',
        partOfSpeech: 'verb',
        meaning: 'chuẩn bị',
        example: 'My mother prepares meals for the family.',
        exampleTranslation: 'Mẹ tôi chuẩn bị bữa ăn cho gia đình.'
      },
      {
        id: 27,
        word: 'sociable',
        pronunciation: '/ˈsəʊʃəbl/',
        partOfSpeech: 'adjective',
        meaning: 'hòa đồng, thân thiện',
        example: 'Doing activities together makes family members more sociable.',
        exampleTranslation: 'Làm các hoạt động cùng nhau làm cho các thành viên gia đình thân thiện hơn.'
      },
      {
        id: 28,
        word: 'take responsibility for',
        pronunciation: '/teɪk rɪˌspɒnsəˈbɪləti fɔ��(r)/',
        partOfSpeech: 'verb phrase',
        meaning: 'chịu trách nhiệm về',
        example: 'Each person should take responsibility for their own tasks.',
        exampleTranslation: 'Mỗi người nên chịu trách nhiệm về nhiệm vụ của mình.'
      },
      {
        id: 29,
        word: 'tend',
        pronunciation: '/tend/',
        partOfSpeech: 'verb',
        meaning: 'có xu hướng, có khuynh hướng',
        example: 'Children tend to follow their parents example.',
        exampleTranslation: 'Trẻ em có xu hướng làm theo tấm gương của bố mẹ.'
      },
      {
        id: 30,
        word: 'benefit',
        pronunciation: '/ˈbenɪfɪt/',
        partOfSpeech: 'noun/verb',
        meaning: 'lợi ích, có lợi',
        example: 'Sharing housework benefits the whole family.',
        exampleTranslation: 'Chia sẻ việc nhà có lợi cho cả gia đình.'
      }
    ]
  },
  {
    id: 2,
    title: 'Unit 2: Humans and the Environment',
    topic: 'Con người và Môi trường',
    description: 'Từ vựng về môi trường và bảo vệ thiên nhiên',
    vocabulary: [
      {
        id: 9,
        word: 'environment',
        pronunciation: '/ɪnˈvaɪrənmənt/',
        partOfSpeech: 'noun',
        meaning: 'môi trường',
        example: 'We must protect the environment for future generations.',
        exampleTranslation: 'Chúng ta phải bảo vệ môi trường cho thế hệ tương lai.'
      },
      {
        id: 10,
        word: 'pollution',
        pronunciation: '/pəˈluːʃn/',
        partOfSpeech: 'noun',
        meaning: 'sự ô nhiễm',
        example: 'Air pollution is a serious problem in big cities.',
        exampleTranslation: 'Ô nhiễm không khí là vấn đề nghiêm trọng ở các thành phố lớn.'
      },
      {
        id: 11,
        word: 'recycle',
        pronunciation: '/ˌriːˈsaɪkl/',
        partOfSpeech: 'verb',
        meaning: 'tái chế',
        example: 'We should recycle plastic bottles instead of throwing them away.',
        exampleTranslation: 'Chúng ta nên tái chế chai nhựa thay vì vứt đi.'
      },
      {
        id: 12,
        word: 'sustainable',
        pronunciation: '/səˈsteɪnəbl/',
        partOfSpeech: 'adjective',
        meaning: 'bền vững',
        example: 'Sustainable development is essential for our planet.',
        exampleTranslation: 'Phát triển bền vững là cần thiết cho hành tinh của chúng ta.'
      },
      {
        id: 13,
        word: 'carbon footprint',
        pronunciation: '/ˈkɑːbən ˈfʊtprɪnt/',
        partOfSpeech: 'noun phrase',
        meaning: 'lượng khí thải carbon',
        example: 'We can reduce our carbon footprint by using public transport.',
        exampleTranslation: 'Chúng ta có thể giảm lượng khí thải carbon bằng cách sử dụng phương tiện công cộng.'
      },
      {
        id: 14,
        word: 'deforestation',
        pronunciation: '/ˌdiːˌfɒrɪˈsteɪʃn/',
        partOfSpeech: 'noun',
        meaning: 'nạn phá rừng',
        example: 'Deforestation leads to the loss of biodiversity.',
        exampleTranslation: 'Nạn phá rừng dẫn đến mất đa dạng sinh học.'
      },
      {
        id: 15,
        word: 'renewable',
        pronunciation: '/rɪˈnjuːəbl/',
        partOfSpeech: 'adjective',
        meaning: 'có thể tái tạo',
        example: 'Solar energy is a renewable source of power.',
        exampleTranslation: 'Năng lượng mặt trời là nguồn năng lượng có thể tái tạo.'
      },
      {
        id: 16,
        word: 'waste',
        pronunciation: '/weɪst/',
        partOfSpeech: 'noun/verb',
        meaning: 'rác thải, lãng phí',
        example: 'We need to reduce waste in our daily lives.',
        exampleTranslation: 'Chúng ta cần giảm rác thải trong cuộc sống hàng ngày.'
      }
    ]
  },
  {
    id: 3,
    title: 'Unit 3: Music',
    topic: 'Âm nhạc',
    description: 'Từ vựng về âm nhạc và các thể loại nhạc',
    vocabulary: [
      {
        id: 17,
        word: 'melody',
        pronunciation: '/ˈmelədi/',
        partOfSpeech: 'noun',
        meaning: 'giai điệu',
        example: 'The melody of this song is very catchy.',
        exampleTranslation: 'Giai điệu của bài hát này rất dễ nhớ.'
      },
      {
        id: 18,
        word: 'rhythm',
        pronunciation: '/ˈrɪðəm/',
        partOfSpeech: 'noun',
        meaning: 'nhịp điệu',
        example: 'The dancers moved to the rhythm of the music.',
        exampleTranslation: 'Các vũ công di chuyển theo nhịp điệu của âm nhạc.'
      },
      {
        id: 19,
        word: 'composer',
        pronunciation: '/kəmˈpəʊzə(r)/',
        partOfSpeech: 'noun',
        meaning: 'nhà soạn nhạc',
        example: 'Mozart was a famous classical composer.',
        exampleTranslation: 'Mozart là một nhà soạn nhạc cổ điển nổi tiếng.'
      },
      {
        id: 20,
        word: 'performance',
        pronunciation: '/pəˈfɔːməns/',
        partOfSpeech: 'noun',
        meaning: 'buổi biểu diễn',
        example: 'The band gave an amazing performance last night.',
        exampleTranslation: 'Ban nhạc đã có buổi biểu diễn tuyệt vời tối qua.'
      },
      {
        id: 21,
        word: 'lyrics',
        pronunciation: '/ˈlɪrɪks/',
        partOfSpeech: 'noun',
        meaning: 'lời bài hát',
        example: 'The lyrics of this song are very meaningful.',
        exampleTranslation: 'Lời bài hát này rất ý nghĩa.'
      },
      {
        id: 22,
        word: 'genre',
        pronunciation: '/ˈʒɒnrə/',
        partOfSpeech: 'noun',
        meaning: 'thể loại',
        example: 'Pop is my favorite music genre.',
        exampleTranslation: 'Pop là thể loại nhạc yêu thích của tôi.'
      },
      {
        id: 23,
        word: 'instrument',
        pronunciation: '/ˈɪnstrəmənt/',
        partOfSpeech: 'noun',
        meaning: 'nhạc cụ',
        example: 'She plays several musical instruments.',
        exampleTranslation: 'Cô ấy chơi nhiều loại nhạc cụ.'
      },
      {
        id: 24,
        word: 'talented',
        pronunciation: '/ˈtæləntɪd/',
        partOfSpeech: 'adjective',
        meaning: 'tài năng',
        example: 'He is a very talented musician.',
        exampleTranslation: 'Anh ấy là một nhạc sĩ rất tài năng.'
      }
    ]
  },
  {
    id: 4,
    title: 'Unit 4: For a Better Community',
    topic: 'Vì một cộng đồng tốt đẹp hơn',
    description: 'Từ vựng về hoạt động tình nguyện và cộng đồng',
    vocabulary: [
      {
        id: 25,
        word: 'volunteer',
        pronunciation: '/ˌvɒlənˈtɪə(r)/',
        partOfSpeech: 'noun/verb',
        meaning: 'tình nguyện viên, làm tình nguyện',
        example: 'Many students volunteer at the local charity.',
        exampleTranslation: 'Nhiều học sinh làm tình nguyện tại tổ chức từ thiện địa phương.'
      },
      {
        id: 26,
        word: 'community',
        pronunciation: '/kəˈmjuːnəti/',
        partOfSpeech: 'noun',
        meaning: 'cộng đồng',
        example: 'We need to work together to improve our community.',
        exampleTranslation: 'Chúng ta cần làm việc cùng nhau để cải thiện cộng đồng.'
      },
      {
        id: 27,
        word: 'donate',
        pronunciation: '/dəʊˈneɪt/',
        partOfSpeech: 'verb',
        meaning: 'quyên góp',
        example: 'They donated clothes to poor children.',
        exampleTranslation: 'Họ quyên góp quần áo cho trẻ em nghèo.'
      },
      {
        id: 28,
        word: 'charity',
        pronunciation: '/ˈtʃærəti/',
        partOfSpeech: 'noun',
        meaning: 'từ thiện',
        example: 'The charity helps homeless people in the city.',
        exampleTranslation: 'Tổ chức từ thiện giúp đỡ người vô gia cư trong thành phố.'
      },
      {
        id: 29,
        word: 'compassion',
        pronunciation: '/kəmˈpæʃn/',
        partOfSpeech: 'noun',
        meaning: 'lòng thương cảm',
        example: 'She showed great compassion for the elderly.',
        exampleTranslation: 'Cô ấy thể hiện lòng thương cảm lớn lao đối với người già.'
      },
      {
        id: 30,
        word: 'participate',
        pronunciation: '/pɑːˈtɪsɪpeɪt/',
        partOfSpeech: 'verb',
        meaning: 'tham gia',
        example: 'Everyone can participate in community activities.',
        exampleTranslation: 'Mọi người đều có thể tham gia các hoạt động cộng đồng.'
      },
      {
        id: 31,
        word: 'disabled',
        pronunciation: '/dɪsˈeɪbld/',
        partOfSpeech: 'adjective',
        meaning: 'khuyết tật',
        example: 'The organization supports disabled people.',
        exampleTranslation: 'Tổ chức hỗ trợ người khuyết tật.'
      },
      {
        id: 32,
        word: 'benefit',
        pronunciation: '/ˈbenɪfɪt/',
        partOfSpeech: 'noun/verb',
        meaning: 'lợi ích, có lợi',
        example: 'Volunteer work benefits both the community and the volunteers.',
        exampleTranslation: 'Công việc tình nguyện có lợi cho cả cộng đồng và tình nguyện viên.'
      }
    ]
  },
  {
    id: 5,
    title: 'Unit 5: Inventions',
    topic: 'Các phát minh',
    description: 'Từ vựng về công nghệ và các phát minh',
    vocabulary: [
      {
        id: 33,
        word: 'invention',
        pronunciation: '/ɪnˈvenʃn/',
        partOfSpeech: 'noun',
        meaning: 'phát minh',
        example: 'The Internet is one of the greatest inventions of modern times.',
        exampleTranslation: 'Internet là một trong những phát minh vĩ đại nhất của thời hiện đại.'
      },
      {
        id: 34,
        word: 'device',
        pronunciation: '/dɪˈvaɪs/',
        partOfSpeech: 'noun',
        meaning: 'thiết bị',
        example: 'Smartphones are essential devices in our daily lives.',
        exampleTranslation: 'Điện thoại thông minh là thiết bị thiết yếu trong cuộc sống hàng ngày.'
      },
      {
        id: 35,
        word: 'innovative',
        pronunciation: '/ˈɪnəveɪtɪv/',
        partOfSpeech: 'adjective',
        meaning: 'đổi mới, sáng tạo',
        example: 'This is an innovative solution to the problem.',
        exampleTranslation: 'Đây là giải pháp sáng tạo cho vấn đề.'
      },
      {
        id: 36,
        word: 'technology',
        pronunciation: '/tekˈnɒlədʒi/',
        partOfSpeech: 'noun',
        meaning: 'công nghệ',
        example: 'Technology has changed the way we communicate.',
        exampleTranslation: 'Công nghệ đã thay đổi cách chúng ta giao tiếp.'
      },
      {
        id: 37,
        word: 'portable',
        pronunciation: '/ˈpɔːtəbl/',
        partOfSpeech: 'adjective',
        meaning: 'có thể mang theo',
        example: 'Laptops are portable computers.',
        exampleTranslation: 'Máy tính xách tay là máy tính có thể mang theo.'
      },
      {
        id: 38,
        word: 'convenient',
        pronunciation: '/kənˈviːniənt/',
        partOfSpeech: 'adjective',
        meaning: 'tiện lợi',
        example: 'Online shopping is very convenient.',
        exampleTranslation: 'Mua sắm trực tuyến rất tiện lợi.'
      },
      {
        id: 39,
        word: 'patent',
        pronunciation: '/ˈpætnt/',
        partOfSpeech: 'noun',
        meaning: 'bằng sáng chế',
        example: 'He got a patent for his new invention.',
        exampleTranslation: 'Anh ấy nhận được bằng sáng chế cho phát minh mới.'
      },
      {
        id: 40,
        word: 'discover',
        pronunciation: '/dɪˈskʌvə(r)/',
        partOfSpeech: 'verb',
        meaning: 'khám phá',
        example: 'Scientists discovered a new planet.',
        exampleTranslation: 'Các nhà khoa học đã khám phá ra một hành tinh mới.'
      }
    ]
  },
  {
    id: 6,
    title: 'Unit 6: Gender Equality',
    topic: 'Bình đẳng giới',
    description: 'Từ vựng về bình đẳng giới và vai trò trong xã hội',
    vocabulary: [
      {
        id: 41,
        word: 'gender equality',
        pronunciation: '/ˈdʒendə(r) iˈkwɒləti/',
        partOfSpeech: 'noun phrase',
        meaning: 'bình đẳng giới',
        example: 'Gender equality is a fundamental human right.',
        exampleTranslation: 'Bình đẳng giới là quyền con người cơ bản.'
      },
      {
        id: 42,
        word: 'discrimination',
        pronunciation: '/dɪˌskrɪmɪˈneɪʃn/',
        partOfSpeech: 'noun',
        meaning: 'sự phân biệt đối xử',
        example: 'We must fight against gender discrimination in the workplace.',
        exampleTranslation: 'Chúng ta phải chống lại sự phân biệt giới tính tại nơi làm việc.'
      },
      {
        id: 43,
        word: 'opportunity',
        pronunciation: '/ˌɒpəˈtjuːnəti/',
        partOfSpeech: 'noun',
        meaning: 'cơ hội',
        example: 'Everyone deserves equal opportunities regardless of gender.',
        exampleTranslation: 'Mọi người đều xứng đáng có cơ hội bình đẳng bất kể giới tính.'
      },
      {
        id: 44,
        word: 'wage',
        pronunciation: '/weɪdʒ/',
        partOfSpeech: 'noun',
        meaning: 'tiền lương',
        example: 'Men and women should receive equal wages for equal work.',
        exampleTranslation: 'Nam và nữ nên nhận lương bình đẳng cho công việc như nhau.'
      },
      {
        id: 45,
        word: 'pursue',
        pronunciation: '/pəˈsjuː/',
        partOfSpeech: 'verb',
        meaning: 'theo đuổi',
        example: 'Women should be able to pursue any career they choose.',
        exampleTranslation: 'Phụ nữ nên có thể theo đuổi bất kỳ nghề nghiệp nào họ chọn.'
      },
      {
        id: 46,
        word: 'stereotype',
        pronunciation: '/ˈsteriətaɪp/',
        partOfSpeech: 'noun',
        meaning: 'định kiến, khuôn mẫu',
        example: 'We need to break down gender stereotypes in education.',
        exampleTranslation: 'Chúng ta cần phá vỡ các định kiến giới trong giáo dục.'
      },
      {
        id: 47,
        word: 'empower',
        pronunciation: '/ɪmˈpaʊə(r)/',
        partOfSpeech: 'verb',
        meaning: 'trao quyền, làm cho mạnh mẽ hơn',
        example: 'Education empowers women to make their own choices.',
        exampleTranslation: 'Giáo dục trao quyền cho phụ nữ đưa ra lựa chọn của riêng mình.'
      },
      {
        id: 48,
        word: 'violence',
        pronunciation: '/ˈva��ələns/',
        partOfSpeech: 'noun',
        meaning: 'bạo lực',
        example: 'We must end violence against women and girls.',
        exampleTranslation: 'Chúng ta phải chấm dứt bạo lực đối với phụ nữ và trẻ em gái.'
      },
      {
        id: 49,
        word: 'right',
        pronunciation: '/raɪt/',
        partOfSpeech: 'noun',
        meaning: 'quyền',
        example: 'Women have the right to vote and participate in politics.',
        exampleTranslation: 'Phụ nữ có quyền bầu cử và tham gia chính trị.'
      },
      {
        id: 50,
        word: 'respect',
        pronunciation: '/rɪˈspekt/',
        partOfSpeech: 'verb/noun',
        meaning: 'tôn trọng',
        example: 'We should respect people of all genders equally.',
        exampleTranslation: 'Chúng ta nên tôn trọng mọi người ở mọi giới tính như nhau.'
      }
    ]
  },
  {
    id: 7,
    title: 'Unit 7: Viet Nam and International Organisations',
    topic: 'Việt Nam và các tổ chức quốc tế',
    description: 'Từ vựng về các tổ chức quốc tế và hợp tác toàn cầu',
    vocabulary: [
      {
        id: 51,
        word: 'organisation',
        pronunciation: '/ˌɔːɡənaɪˈzeɪʃn/',
        partOfSpeech: 'noun',
        meaning: 'tổ chức',
        example: 'The United Nations is an international organisation.',
        exampleTranslation: 'Liên Hợp Quốc là một tổ chức quốc tế.'
      },
      {
        id: 52,
        word: 'cooperation',
        pronunciation: '/kəʊˌɒpəˈreɪʃn/',
        partOfSpeech: 'noun',
        meaning: 'sự hợp tác',
        example: 'International cooperation is essential for peace.',
        exampleTranslation: 'Hợp tác quốc tế là cần thiết cho hòa bình.'
      },
      {
        id: 53,
        word: 'member',
        pronunciation: '/ˈmembə(r)/',
        partOfSpeech: 'noun',
        meaning: 'thành viên',
        example: 'Vietnam is a member of ASEAN.',
        exampleTranslation: 'Việt Nam là thành viên của ASEAN.'
      },
      {
        id: 54,
        word: 'promote',
        pronunciation: '/prəˈməʊt/',
        partOfSpeech: 'verb',
        meaning: 'thúc đẩy, quảng bá',
        example: 'The organisation promotes human rights worldwide.',
        exampleTranslation: 'Tổ chức thúc đẩy quyền con người trên toàn thế giới.'
      },
      {
        id: 55,
        word: 'peacekeeping',
        pronunciation: '/ˈpiːskiːpɪŋ/',
        partOfSpeech: 'noun',
        meaning: 'gìn giữ hòa bình',
        example: 'Vietnam participates in UN peacekeeping missions.',
        exampleTranslation: 'Việt Nam tham gia các nhiệm v��� gìn giữ hòa bình của LHQ.'
      },
      {
        id: 56,
        word: 'relation',
        pronunciation: '/rɪˈleɪʃn/',
        partOfSpeech: 'noun',
        meaning: 'quan hệ',
        example: 'Vietnam has good relations with many countries.',
        exampleTranslation: 'Việt Nam có quan hệ tốt với nhiều quốc gia.'
      },
      {
        id: 57,
        word: 'solidarity',
        pronunciation: '/ˌsɒlɪˈdærəti/',
        partOfSpeech: 'noun',
        meaning: 'tình đoàn kết',
        example: 'ASEAN promotes solidarity among member countries.',
        exampleTranslation: 'ASEAN thúc đẩy tình đoàn kết giữa các nước thành viên.'
      },
      {
        id: 58,
        word: 'principle',
        pronunciation: '/ˈprɪnsəpl/',
        partOfSpeech: 'noun',
        meaning: 'nguyên tắc',
        example: 'The UN is based on principles of equality and peace.',
        exampleTranslation: 'LHQ dựa trên các nguyên tắc bình đẳng và hòa bình.'
      },
      {
        id: 59,
        word: 'summit',
        pronunciation: '/ˈsʌmɪt/',
        partOfSpeech: 'noun',
        meaning: 'hội nghị thượng đỉnh',
        example: 'World leaders attend the annual summit.',
        exampleTranslation: 'Các nhà lãnh đạo thế giới tham dự hội nghị thượng đỉnh hàng năm.'
      },
      {
        id: 60,
        word: 'treaty',
        pronunciation: '/ˈtriːti/',
        partOfSpeech: 'noun',
        meaning: 'hiệp ước',
        example: 'Countries signed a peace treaty to end the conflict.',
        exampleTranslation: 'Các quốc gia đã ký hiệp ước hòa bình để chấm dứt xung đột.'
      }
    ]
  },
  {
    id: 8,
    title: 'Unit 8: New Ways to Learn',
    topic: 'Những cách học mới',
    description: 'Từ vựng về phương pháp học tập hiện đại và công nghệ giáo dục',
    vocabulary: [
      {
        id: 61,
        word: 'online learning',
        pronunciation: '/ˈɒnlaɪn ˈlɜːnɪŋ/',
        partOfSpeech: 'noun phrase',
        meaning: 'học trực tuyến',
        example: 'Online learning has become popular during the pandemic.',
        exampleTranslation: 'Học trực tuyến đã trở nên phổ biến trong đại dịch.'
      },
      {
        id: 62,
        word: 'blended learning',
        pronunciation: '/ˈblendɪd ˈlɜːnɪŋ/',
        partOfSpeech: 'noun phrase',
        meaning: 'học kết hợp',
        example: 'Blended learning combines online and face-to-face instruction.',
        exampleTranslation: 'Học kết hợp kết hợp giảng dạy trực tuyến và trực tiếp.'
      },
      {
        id: 63,
        word: 'distraction',
        pronunciation: '/dɪˈstrækʃn/',
        partOfSpeech: 'noun',
        meaning: 'sự mất tập trung',
        example: 'Social media can be a distraction when studying.',
        exampleTranslation: 'Mạng xã hội có thể là một sự phân tâm khi học.'
      },
      {
        id: 64,
        word: 'concentrate',
        pronunciation: '/ˈkɒnsntreɪt/',
        partOfSpeech: 'verb',
        meaning: 'tập trung',
        example: 'I need to concentrate on my homework.',
        exampleTranslation: 'Tôi cần tập trung vào bài tập về nhà.'
      },
      {
        id: 65,
        word: 'strategy',
        pronunciation: '/ˈstrætədʒi/',
        partOfSpeech: 'noun',
        meaning: 'chiến lược',
        example: 'Good learning strategies help students succeed.',
        exampleTranslation: 'Chiến lược học tập tốt giúp học sinh thành công.'
      },
      {
        id: 66,
        word: 'face-to-face',
        pronunciation: '/ˌfeɪs tə ˈfeɪs/',
        partOfSpeech: 'adjective',
        meaning: 'trực tiếp, mặt đối mặt',
        example: 'Face-to-face classes allow better interaction.',
        exampleTranslation: 'Lớp học trực tiếp cho phép tương tác tốt hơn.'
      },
      {
        id: 67,
        word: 'digital',
        pronunciation: '/ˈdɪdʒɪtl/',
        partOfSpeech: 'adjective',
        meaning: 'kỹ thuật số',
        example: 'Digital learning resources are easily accessible.',
        exampleTranslation: 'Tài nguyên học tập kỹ thuật số dễ dàng tiếp cận.'
      },
      {
        id: 68,
        word: 'effective',
        pronunciation: '/ɪˈfektɪv/',
        partOfSpeech: 'adjective',
        meaning: 'hiệu quả',
        example: 'Active learning is more effective than passive listening.',
        exampleTranslation: 'Học tích cực hiệu quả hơn nghe thụ động.'
      },
      {
        id: 69,
        word: 'access',
        pronunciation: '/ˈækses/',
        partOfSpeech: 'verb/noun',
        meaning: 'truy cập, tiếp cận',
        example: 'Students can access learning materials anytime.',
        exampleTranslation: 'Học sinh có thể truy cập tài liệu học tập bất cứ lúc nào.'
      },
      {
        id: 70,
        word: 'interactive',
        pronunciation: '/ˌɪntərˈæktɪv/',
        partOfSpeech: 'adjective',
        meaning: 'tương tác',
        example: 'Interactive exercises make learning more engaging.',
        exampleTranslation: 'Các bài tập tương tác làm cho việc học hấp dẫn hơn.'
      }
    ]
  },
  {
    id: 9,
    title: 'Unit 9: Protecting the Environment',
    topic: 'Bảo vệ môi trường',
    description: 'Từ vựng về bảo vệ môi trường và giải pháp xanh',
    vocabulary: [
      {
        id: 71,
        word: 'protect',
        pronunciation: '/prəˈtekt/',
        partOfSpeech: 'verb',
        meaning: 'bảo vệ',
        example: 'We need to protect our natural environment.',
        exampleTranslation: 'Chúng ta cần bảo vệ môi trường tự nhiên của mình.'
      },
      {
        id: 72,
        word: 'ecosystem',
        pronunciation: '/ˈiːkəʊsɪstəm/',
        partOfSpeech: 'noun',
        meaning: 'hệ sinh thái',
        example: 'Pollution damages the ecosystem.',
        exampleTranslation: 'Ô nhiễm làm hỏng hệ sinh thái.'
      },
      {
        id: 73,
        word: 'endangered',
        pronunciation: '/ɪnˈdeɪndʒəd/',
        partOfSpeech: 'adjective',
        meaning: 'bị nguy hiểm, có nguy cơ tuyệt chủng',
        example: 'Many animal species are endangered due to habitat loss.',
        exampleTranslation: 'Nhiều loài động vật đang bị nguy hiểm do mất môi trường sống.'
      },
      {
        id: 74,
        word: 'conservation',
        pronunciation: '/ˌkɒnsəˈveɪʃn/',
        partOfSpeech: 'noun',
        meaning: 'sự bảo tồn',
        example: 'Wildlife conservation is important for biodiversity.',
        exampleTranslation: 'Bảo tồn động vật hoang dã rất quan trọng cho đa dạng sinh học.'
      },
      {
        id: 75,
        word: 'habitat',
        pronunciation: '/ˈhæbɪtæt/',
        partOfSpeech: 'noun',
        meaning: 'môi trường sống',
        example: 'Forests are the natural habitat of many animals.',
        exampleTranslation: 'Rừng là môi trường sống tự nhiên của nhiều loài động vật.'
      },
      {
        id: 76,
        word: 'emit',
        pronunciation: '/iˈmɪt/',
        partOfSpeech: 'verb',
        meaning: 'thải ra, phát ra',
        example: 'Cars emit harmful gases into the atmosphere.',
        exampleTranslation: 'Ô tô thải ra khí độc hại vào bầu khí quyển.'
      },
      {
        id: 77,
        word: 'dispose',
        pronunciation: '/dɪˈspəʊz/',
        partOfSpeech: 'verb',
        meaning: 'vứt bỏ, xử lý',
        example: 'We should dispose of waste properly.',
        exampleTranslation: 'Chúng ta nên xử lý chất thải đúng cách.'
      },
      {
        id: 78,
        word: 'single-use',
        pronunciation: '/ˌsɪŋɡl ˈjuːs/',
        partOfSpeech: 'adjective',
        meaning: 'dùng một lần',
        example: 'Single-use plastic bags harm the environment.',
        exampleTranslation: 'Túi nhựa dùng một lần gây hại cho môi trường.'
      },
      {
        id: 79,
        word: 'awareness',
        pronunciation: '/əˈweənəs/',
        partOfSpeech: 'noun',
        meaning: 'nhận thức',
        example: 'We need to raise awareness about climate change.',
        exampleTranslation: 'Chúng ta cần nâng cao nhận thức về biến đổi khí hậu.'
      },
      {
        id: 80,
        word: 'preserve',
        pronunciation: '/prɪˈzɜːv/',
        partOfSpeech: 'verb',
        meaning: 'bảo tồn, giữ gìn',
        example: 'We must preserve natural resources for future generations.',
        exampleTranslation: 'Chúng ta phải bảo tồn tài nguyên thiên nhiên cho các thế hệ tương lai.'
      }
    ]
  },
  {
    id: 10,
    title: 'Unit 10: Ecotourism',
    topic: 'Du lịch sinh thái',
    description: 'Từ vựng về du lịch sinh thái và du lịch bền vững',
    vocabulary: [
      {
        id: 81,
        word: 'ecotourism',
        pronunciation: '/ˈiːkəʊtʊərɪzəm/',
        partOfSpeech: 'noun',
        meaning: 'du lịch sinh thái',
        example: 'Ecotourism helps protect nature while providing income.',
        exampleTranslation: 'Du lịch sinh thái giúp bảo vệ thiên nhiên trong khi cung cấp thu nhập.'
      },
      {
        id: 82,
        word: 'destination',
        pronunciation: '/ˌdestɪˈneɪʃn/',
        partOfSpeech: 'noun',
        meaning: 'điểm đến',
        example: 'Vietnam is a popular tourist destination.',
        exampleTranslation: 'Việt Nam là điểm đến du lịch phổ biến.'
      },
      {
        id: 83,
        word: 'tour guide',
        pronunciation: '/ˈtʊə ɡaɪd/',
        partOfSpeech: 'noun',
        meaning: 'hướng dẫn viên du lịch',
        example: 'The tour guide explained the history of the temple.',
        exampleTranslation: 'Hướng dẫn viên du lịch giải thích lịch sử của ngôi đền.'
      },
      {
        id: 84,
        word: 'wildlife',
        pronunciation: '/ˈwaɪldlaɪf/',
        partOfSpeech: 'noun',
        meaning: 'động vật hoang dã',
        example: 'We saw amazing wildlife on the safari.',
        exampleTranslation: 'Chúng tôi đã thấy động vật hoang dã tuyệt vời trong chuyến đi safari.'
      },
      {
        id: 85,
        word: 'landscape',
        pronunciation: '/ˈlændskeɪp/',
        partOfSpeech: 'noun',
        meaning: 'phong cảnh, cảnh quan',
        example: 'The landscape in Ha Long Bay is breathtaking.',
        exampleTranslation: 'Phong cảnh ở Vịnh Hạ Long thật ngoạn mục.'
      },
      {
        id: 86,
        word: 'impact',
        pronunciation: '/ˈɪmpækt/',
        partOfSpeech: 'noun/verb',
        meaning: 'tác động, ảnh hưởng',
        example: 'Tourism has both positive and negative impacts.',
        exampleTranslation: 'Du lịch có cả tác động tích cực và tiêu cực.'
      },
      {
        id: 87,
        word: 'preserve',
        pronunciation: '/prɪˈzɜːv/',
        partOfSpeech: 'verb',
        meaning: 'bảo tồn',
        example: 'Ecotourism aims to preserve local culture and nature.',
        exampleTranslation: 'Du lịch sinh thái nhằm bảo tồn văn hóa địa phương và thiên nhiên.'
      },
      {
        id: 88,
        word: 'authentic',
        pronunciation: '/ɔːˈθentɪk/',
        partOfSpeech: 'adjective',
        meaning: 'chính gốc, có thật',
        example: 'Tourists want to experience authentic local culture.',
        exampleTranslation: 'Khách du lịch muốn trải nghiệm văn hóa địa phương chính gốc.'
      },
      {
        id: 89,
        word: 'adventure',
        pronunciation: '/ədˈventʃə(r)/',
        partOfSpeech: 'noun',
        meaning: 'cuộc phiêu lưu',
        example: 'Trekking in the mountains is a great adventure.',
        exampleTranslation: 'Leo núi là một cuộc phiêu lưu tuyệt vời.'
      },
      {
        id: 90,
        word: 'breathtaking',
        pronunciation: '/ˈbreθteɪkɪŋ/',
        partOfSpeech: 'adjective',
        meaning: 'ngoạn mục, hấp dẫn',
        example: 'The view from the mountain top was breathtaking.',
        exampleTranslation: 'Cảnh quan từ đỉnh núi thật ngoạn mục.'
      }
    ]
  }
];

export function getUnitById(id: number): Unit | undefined {
  return units.find(unit => unit.id === id);
}

export function getVocabularyByUnitId(unitId: number): Vocabulary[] {
  const unit = getUnitById(unitId);
  return unit ? unit.vocabulary : [];
}