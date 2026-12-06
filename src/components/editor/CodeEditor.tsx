interface Props {
  value: string;
  onChange: (v: string) => void;
  ariaLabel?: string;
}

/**
 * 轻量代码编辑器（原型用原生 textarea）。
 * 生产设计采用 CodeMirror 6 并可懒加载（design 2.7.5 / tasks T-053），此处优先保证可运行与可聚焦无障碍。
 */
export default function CodeEditor({ value, onChange, ariaLabel }: Props) {
  return (
    <textarea
      className="mono"
      aria-label={ariaLabel ?? '代码编辑器'}
      value={value}
      spellCheck={false}
      autoCapitalize="off"
      autoCorrect="off"
      onChange={(e) => onChange(e.target.value)}
    />
  );
}