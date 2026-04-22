import { useSelector } from "react-redux";

export default function DataInventory() {
  const data = useSelector((state) => state.dataMasjid);
  console.log(data);
  return (
    <div style={{ fontFamily: "helvetica" }}>
      <h1>Data Inventory Masjid PTPA</h1>
      <ul>
        {data.map((item, index) => (
          <li key={index}>
            {item.barang} - {item.jumlah}
          </li>
        ))}
      </ul>
    </div>
  );
}
