import MainLayout from '../../components/layout/MainLayout'

function Dashboard() {
  return (
    <MainLayout title="Dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Patients</h3>
          <p>1,248</p>
        </div>
        <div className="stat-card">
          <h3>Doctors</h3>
          <p>86</p>
        </div>
        <div className="stat-card">
          <h3>Appointments</h3>
          <p>324</p>
        </div>
      </div>
    </MainLayout>
  )
}

export default Dashboard
