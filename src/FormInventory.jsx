import { useDispatch } from "react-redux";
import { addBarang } from "./dataSlice";
import { useState } from "react";

export default function FormInventory() {
  const dispatch = useDispatch();
  const [data, setData] = useState({ barang: "", jumlah: "" });

  function addData(e) {
    e.preventDefault();
    if (data.barang !== "" && data.jumlah !== "") {
      dispatch(addBarang(data));
      setData({ barang: "", jumlah: "" });
    }
  }

  return (
    <form
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        padding: 20,
      }}>
      <div
        style={{ display: "flex", justifyContent: "space-between", gap: 20 }}>
        <input
          type="text"
          placeholder="masukkan nama barang"
          value={data.barang}
          onChange={(e) => setData({ ...data, barang: e.target.value })}
          style={{
            padding: 5,
            borderWidth: 2,
            borderRadius: 10,
            width: "100%",
          }}
        />
        <input
          type="number"
          placeholder="masukkan jumlah barang"
          value={data.jumlah}
          onChange={(e) => setData({ ...data, jumlah: e.target.value })}
          style={{
            padding: 5,
            borderWidth: 2,
            borderRadius: 10,
            width: "100%",
          }}
        />
      </div>

      <button
        onClick={addData}
        style={{
          padding: 5,
          borderWidth: 2,
          borderRadius: 10,
          width: "100%",
        }}>
        tambah barang
      </button>
    </form>
  );
}
