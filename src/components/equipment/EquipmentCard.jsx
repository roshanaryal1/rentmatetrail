export default function EquipmentCard({ equipment }) {
    return (
      <div className="equipment-card">
        <img src={equipment.image} alt={equipment.name} />
        <div className="card-details">
          <h3>{equipment.name}</h3>
          <p className="price">${equipment.dailyRate}/day</p>
          <div className="card-footer">
            <span>{equipment.location}</span>
            <button>Book Now</button>
          </div>
        </div>
      </div>
    );
  }