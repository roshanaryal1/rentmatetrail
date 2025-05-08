import EquipmentGrid from '../components/equipment/EquipmentGrid';
import CategoryFilter from '../components/equipment/CategoryFilter';
import SearchBar from '../components/equipment/SearchBar';
export default function Browse() {
  return (
    <div className="browse-page">
      <div className="filters-container">
        <SearchBar />
        <CategoryFilter />
      </div>
      <EquipmentGrid />
    </div>
  );
}