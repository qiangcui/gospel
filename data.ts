
import { DiagramNode } from './types';

export const treeData: DiagramNode = {
  id: "level-0",
  level: 0,
  title: "태초의 창조",
  category: "god",
  icon: "Sparkles",
  summary: "The Beginning",
  bibleVerse: "태초에 하나님이 천지를 창조하시니라 (창세기 1:1)",
  description: [
    "창조의 시작",
    "하나님의 계획"
  ],
  details: "태초에 하나님께서 천지를 창조하셨습니다. 아무것도 없던 혼돈 속에서 시간과 공간, 그리고 우주 만물을 만드신 위대한 시작점입니다. 하나님은 스스로 계신 분이며, 이 세상을 목적을 가지고 지으셨습니다.",
  children: [
    {
      id: "level-1",
      level: 1,
      title: "창조의 순서",
      category: "god",
      icon: "Leaf",
      summary: "Perfect Environment",
      bibleVerse: "하나님이 지으신 그 모든 것을 보시기에 심히 좋았더라 (창세기 1:31)",
      description: [
        "빛과 자연",
        "완벽한 환경"
      ],
      details: "하나님은 무질서하게 창조하지 않으셨습니다. 사람이 살려면 산소가 필요하고, 산소가 필요하면 녹색 식물이 필요하며, 식물이 자라려면 땅과 빛, 물이 필요합니다. 그래서 하나님께서는 땅, 빛, 물, 녹색 식물 순서대로 창조하여 완벽한 환경을 먼저 만드시고, 마지막 날에 사랑의 교제를 나눌 대상으로 '사람'을 창조하셨습니다.",
      children: [
        {
          id: "level-2",
          level: 2,
          title: "아담과 하와",
          category: "human",
          icon: "Users",
          summary: "Creation of Human",
          bibleVerse: "하나님이 자기 형상 곧 하나님의 형상대로 사람을 창조하시되 (창세기 1:27)",
          description: [
            "하나님의 형상",
            "에덴동산"
          ],
          details: "하나님은 흙으로 사람을 빚으시고 생기를 불어넣어 '아담'과 '하와'를 만드셨습니다. 그들에게 부족함이 없는 낙원 '에덴동산'을 주시며, 하나님과 함께 영원히 행복하게 살도록 축복하셨습니다.",
          children: [
            {
              id: "level-3",
              level: 3,
              title: "타락한 천사",
              category: "sin",
              icon: "CloudLightning",
              summary: "Pride & Fall",
              bibleVerse: "너 아침의 아들 계명성이여 어찌 그리 하늘에서 떨어졌으며 (이사야 14:12)",
              description: [
                "루시퍼의 교만",
                "하나님께 반역"
              ],
              details: "천국에는 하나님을 찬양하는 아름다운 천사 '루시퍼'가 있었습니다. 그러나 그 마음에 '내가 하나님처럼 높아지겠다'는 교만이 들어갔고, 하나님을 반역하여 쫓겨났습니다. 그가 바로 타락한 천사, 즉 '사탄(마귀)'입니다.",
              children: [
                {
                  id: "level-4",
                  level: 4,
                  title: "지옥의 형벌",
                  category: "sin",
                  icon: "Flame",
                  summary: "Eternal Punishment",
                  bibleVerse: "마귀와 그 사자들을 위하여 예비된 영원한 불에 들어가라 (마태복음 25:41)",
                  description: [
                    "영원한 고통",
                    "사탄의 목적지"
                  ],
                  details: "지옥은 원래 사람을 위해 만든 곳이 아니라, 반역한 사탄과 귀신들을 가두기 위해 만들어진 영원한 형벌의 장소입니다. 사탄은 자신이 지옥에 갈 운명임을 알고, 하나님의 사랑을 받는 인간도 함께 지옥으로 끌고 가려는 악한 계획을 세웁니다.",
                  children: [
                    {
                      id: "level-5",
                      level: 5,
                      title: "인간의 죄",
                      category: "sin",
                      icon: "Ban",
                      summary: "Disobedience",
                      bibleVerse: "죄의 삯은 사망이요 하나님의 은사는 영생이니라 (로마서 6:23)",
                      description: [
                        "유혹과 불순종",
                        "선악과 사건"
                      ],
                      details: "사탄은 뱀이 되어 하와를 유혹했습니다. 인간에게 주신 '자유의지'를 악용하여, 하나님이 먹지 말라 하신 선악과를 먹게 했습니다. 이 불순종의 죄로 인해 생명의 근원이신 하나님과의 관계가 끊어졌고(영적 죽음), 결국 육체의 죽음과 지옥 형벌이 찾아왔습니다.",
                      children: [
                        {
                          id: "level-6",
                          level: 6,
                          title: "원죄의 굴레",
                          category: "human",
                          icon: "Link",
                          summary: "Original Sin",
                          bibleVerse: "한 사람으로 말미암아 죄가 세상에 들어오고 (로마서 5:12)",
                          description: [
                            "죄의 대물림",
                            "고통과 죽음"
                          ],
                          details: "아담의 범죄 이후 태어나는 모든 인류는 죄의 본성(원죄)을 가지고 태어납니다. 하나님을 떠난 인간은 마음에 참된 평안이 없고, 근심, 걱정, 질병, 중독 등 여러 가지 고통 속에서 살다가 결국 영원한 죽음을 맞이하게 되었습니다.",
                          children: [
                            {
                              id: "level-7",
                              level: 7,
                              title: "구원의 계획",
                              category: "god",
                              icon: "Gift",
                              summary: "God's Plan",
                              bibleVerse: "하나님이 세상을 이처럼 사랑하사 독생자를 주셨으니 이는 그를 믿는 자마다 멸망하지 않고 영생을 얻게 하려 하심이라 (요한복음 3:16)",
                              description: [
                                "하나님의 선물",
                                "예수님 탄생"
                              ],
                              details: "인간 스스로는 죄 문제를 해결할 수 없기에, 사랑의 하나님께서 직접 구원 계획을 세우셨습니다. 죄 없는 구원자를 보내기 위해 남자의 후손이 아닌, 성령으로 잉태된 '여자의 후손'으로 예수님을 이 땅에 보내셨습니다.",
                              children: [
                                {
                                  id: "level-8",
                                  level: 8,
                                  title: "십자가 사랑",
                                  category: "salvation",
                                  icon: "Heart",
                                  summary: "The Cross",
                                  bibleVerse: "우리가 아직 죄인 되었을 때에 그리스도께서 우리를 위하여 죽으심으로 하나님께서 우리에 대한 자기의 사랑을 확증하셨느니라 (로마서 5:8)",
                                  description: [
                                    "대신 죽으심",
                                    "부활과 승리"
                                  ],
                                  details: "예수님은 죄가 없으신 하나님이시지만, 우리의 모든 죄를 대신 짊어지고 십자가에서 피 흘려 죽으셨습니다. 그리고 3일 만에 죽음을 이기고 부활하셔서, 누구든지 그를 믿으면 죄를 용서받고 구원받는 길을 여셨습니다.",
                                  children: [
                                    {
                                      id: "level-9",
                                      level: 9,
                                      title: "성령과 동행",
                                      category: "salvation",
                                      icon: "Bird",
                                      summary: "Holy Spirit",
                                      bibleVerse: "약속의 성령으로 인치심을 받았으니 (에베소서 1:13)",
                                      description: [
                                        "영원한 보증",
                                        "천국 소망"
                                      ],
                                      details: "예수님을 나의 주인으로 영접할 때, 하나님의 영이신 성령님이 내 안에 들어오십니다. 성령님은 우리가 하나님의 자녀임을 도장 찍듯 보증(인치심)하시고, 이 땅에서 사는 동안 우리를 보호하시며 천국 갈 때까지 영원히 함께하십니다."
                                    }
                                  ]
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
