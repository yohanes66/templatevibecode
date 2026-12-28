export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <a className="logo" href="/#top" aria-label="Scalar.ai homepage" onClick={onClick}>
      <img src="/icons/logo-mark.svg" width="30.37" height="32" alt="" />
      <span>Scalar.ai</span>
    </a>
  )
}
