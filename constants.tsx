import { 
  Droplets, 
  Sprout, 
  Flame, 
  Globe, 
  Mic, 
  Sparkles, 
  Lightbulb, 
  Target,
  Waves
} from 'lucide-react';
import { SlideData } from './types';

export const SLIDES: SlideData[] = [
  {
    id: 'intro',
    type: 'intro',
    title: "채수훈",
    subtitle: "지혜로운 전략가, 창의적 기획자",
    theme: 'dark',
    content: [
      {
        heading: "겨울 시냇물이 봄의 나무를 키우다",
        description: "어떤 환경에서도 유연하게 적응하며, 창의적인 아이디어로 결실을 맺는 사람입니다.",
        icon: Waves
      }
    ]
  },
  {
    id: 'identity',
    type: 'identity',
    title: "핵심 정체성",
    subtitle: "Core Identity",
    theme: 'water',
    content: [
      {
        heading: "지혜와 유연함 (계수)",
        description: "빗물과 시냇물처럼, 어떠한 환경에서도 모양을 바꾸어 적응하는 탁월한 유연성을 가졌습니다.",
        points: ["총명한 직관력", "섬세한 감수성", "탁월한 적응력"],
        icon: Droplets
      },
      {
        heading: "내면의 열정 (외유내강)",
        description: "겉으로는 차분해 보이지만, 내면에는 성장에 대한 욕구와 목표를 향한 무서운 집중력을 가지고 있습니다.",
        icon: Flame
      }
    ]
  },
  {
    id: 'career',
    type: 'career',
    title: "직업적 DNA",
    subtitle: "Professional DNA",
    theme: 'wood',
    content: [
      {
        heading: "식상생재 (食傷生財)",
        description: "단순한 생각을 넘어, 재능과 아이디어를 통해 실질적인 성과와 가치를 만들어내는 구조입니다.",
        points: ["기획 및 개발", "마케팅 & 브랜딩", "지식 콘텐츠 생산"],
        icon: Lightbulb
      },
      {
        heading: "창의적 표현력",
        description: "생각에 그치지 않고 언어, 예술, 기술로 구체화하여 세상에 내놓는 능력이 탁월합니다.",
        icon: Sprout
      }
    ]
  },
  {
    id: 'keywords',
    type: 'keywords',
    title: "강점과 해석",
    subtitle: "Modern Keywords",
    theme: 'fire',
    content: [
      {
        heading: "역마 (Global Mobility)",
        description: "변화하는 환경에서 더 큰 성과를 냅니다. 해외 비즈니스 및 디지털 노마드적 성향.",
        icon: Globe
      },
      {
        heading: "도화 (Personal Branding)",
        description: "대중의 시선을 사로잡는 매력. SNS, 연설, 퍼스널 브랜딩에 강력한 강점이 있습니다.",
        icon: Mic
      },
      {
        heading: "귀문 (Intuitive Insight)",
        description: "남들이 보지 못하는 디테일을 잡아내는 천재적인 직관력과 분석력.",
        icon: Sparkles
      }
    ]
  },
  {
    id: 'vision',
    type: 'vision',
    title: "2024년 비전",
    subtitle: "Vision 2024",
    theme: 'dark',
    content: [
      {
        heading: "나만의 깃발을 꽂는 해",
        description: "아이디어를 기록하여 구체적인 자산으로 만들고, 변화를 두려워하지 않으며 나아갑니다.",
        points: [
          "내실을 다지는 브랜딩",
          "아이디어의 기록과 수익화",
          "적극적인 변화 수용"
        ],
        icon: Target
      }
    ]
  }
];