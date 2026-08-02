export interface ChordProgression {
  id: string
  degrees: string[]
  label: string
  mood: string
  category: 'dark' | 'hypnotic' | 'industrial' | 'acid' | 'ambient'
}

export const chordProgressions: ChordProgression[] = [
  { id: 'dm-01', degrees: ['i', 'VII'], label: 'i → VII', mood: '最もシンプルな2コードループ。重く暗い', category: 'dark' },
  { id: 'dm-02', degrees: ['i', 'VI'], label: 'i → VI', mood: '哀愁感。テクノポップにも', category: 'dark' },
  { id: 'dm-03', degrees: ['i', 'VII', 'VI', 'VII'], label: 'i → VII → VI → VII', mood: '4コードループ。ドラマチック', category: 'dark' },
  { id: 'dm-04', degrees: ['i', 'iv'], label: 'i → iv', mood: 'マイナー同士。重厚感', category: 'dark' },
  { id: 'dm-05', degrees: ['i', 'VI', 'III', 'VII'], label: 'i → VI → III → VII', mood: '王道マイナー循環', category: 'dark' },
  { id: 'dm-06', degrees: ['i', '♭VII', '♭VI', '♭VII'], label: 'i → ♭VII → ♭VI → ♭VII', mood: 'ロック的なパワー感', category: 'dark' },
  { id: 'ht-01', degrees: ['i', '♭VII'], label: 'i → ♭VII', mood: '2コード往復。ミニマルテクノの基本', category: 'hypnotic' },
  { id: 'ht-02', degrees: ['i', 'v'], label: 'i → v', mood: 'マイナー5度。不安定な浮遊感', category: 'hypnotic' },
  { id: 'ht-03', degrees: ['i', '♭II'], label: 'i → ♭II', mood: 'フリジアン感。スペイン・ダーク', category: 'hypnotic' },
  { id: 'ht-04', degrees: ['i', '♭VII', '♭VI'], label: 'i → ♭VII → ♭VI', mood: '3コードループ。トランス定番', category: 'hypnotic' },
  { id: 'ht-05', degrees: ['i', 'iv', '♭VII', '♭III'], label: 'i → iv → ♭VII → ♭III', mood: '4コード。ゆっくり展開する催眠感', category: 'hypnotic' },
  { id: 'in-01', degrees: ['i', '♭II'], label: 'i → ♭II', mood: 'フリジアン。不穏・緊張', category: 'industrial' },
  { id: 'in-02', degrees: ['i', '♭v'], label: 'i → ♭v', mood: '減5度。不協和・実験的', category: 'industrial' },
  { id: 'in-03', degrees: ['i', 'vii°'], label: 'i → vii°', mood: '導音コード。解決しない緊張', category: 'industrial' },
  { id: 'in-04', degrees: ['i', '♭II', 'i'], label: 'i → ♭II → i', mood: '1コード往復。ドローン的', category: 'industrial' },
  { id: 'in-05', degrees: ['i', '♭VI', '♭II', 'i'], label: 'i → ♭VI → ♭II → i', mood: '4コード。映画的な緊張感', category: 'industrial' },
  { id: 'ac-01', degrees: ['i', 'IV'], label: 'i → IV', mood: 'マイナー→メジャー4度。アシッドハウス定番', category: 'acid' },
  { id: 'ac-02', degrees: ['i', 'iv', 'V'], label: 'i → iv → V', mood: 'マイナーケーデンス。グルーヴィ', category: 'acid' },
  { id: 'ac-03', degrees: ['i', '♭III', 'IV', '♭VII'], label: 'i → ♭III → IV → ♭VII', mood: '4コード。ファンキーなテクノ', category: 'acid' },
  { id: 'ac-04', degrees: ['i', '♭VI', '♭VII'], label: 'i → ♭VI → ♭VII', mood: '3コード。明るめのテクノ', category: 'acid' },
  { id: 'am-01', degrees: ['I', 'V'], label: 'I → V', mood: 'メジャー2コード。開放的', category: 'ambient' },
  { id: 'am-02', degrees: ['I', 'IV', 'V', 'IV'], label: 'I → IV → V → IV', mood: 'メジャー循環。明るいアンビエント', category: 'ambient' },
  { id: 'am-03', degrees: ['i', '♭VI', '♭III', '♭VII'], label: 'i → ♭VI → ♭III → ♭VII', mood: '4コード。壮大な浮遊感', category: 'ambient' },
  { id: 'am-04', degrees: ['I', 'ii', 'IV', 'I'], label: 'I → ii → IV → I', mood: '穏やかな循環', category: 'ambient' },
  { id: 'am-05', degrees: ['I', '♭VII', 'IV', 'I'], label: 'I → ♭VII → IV → I', mood: 'ミクソリディアン感。ドリーミー', category: 'ambient' },
]
