import ToggleButton from './ToggleButton'

function UnmemorizedFilter({ checked, onChange }) {
  return (
    <ToggleButton
      label="미암기"
      active={checked}
      onClick={() => onChange(!checked)}
    />
  )
}

export default UnmemorizedFilter
