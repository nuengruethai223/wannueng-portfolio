type MenuCardProps = {
  order: string
  title: string
  description: string
  accentClass: string
  onClick: () => void
}

export function MenuCard({
  order,
  title,
  description,
  accentClass,
  onClick,
}: MenuCardProps) {
  return (
    <button type="button" className={`menu-card ${accentClass}`} onClick={onClick}>
      <div className="menu-card-order">{order}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="menu-card-arrow" aria-hidden="true">
        →
      </span>
    </button>
  )
}
