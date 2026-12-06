// 帧模型与场景模型（design 2.6.2）
// Frame 不可变、带文字化状态（ARIA live 与降级共用）；VisualModel.build 必须是纯函数，
// 同样的参数必然得到相同的帧序列——这是单步后退、快照测试与分享链接的前提。

export interface Frame<TState> {
  readonly index: number;
  readonly state: TState;
  /** 文字化状态描述，供屏幕阅读器朗读与图表降级使用 */
  readonly text: string;
  /** 该帧停留时长（毫秒），允许不等长 */
  readonly durationMs: number;
}

export interface VisualModel<TParams, TState> {
  build(params: TParams): readonly Frame<TState>[];
}