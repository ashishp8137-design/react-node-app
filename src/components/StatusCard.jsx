function StatusCard({
  title,
  value,
  description,
  icon
}) {

  return (

    <div className="status-card">

      <div className="card-icon">
        {icon}
      </div>

      <h3>{title}</h3>

      <h2>{value}</h2>

      <p>{description}</p>

    </div>

  )

}

export default StatusCard