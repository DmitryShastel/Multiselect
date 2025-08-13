import { Multiselect } from "./components/Multiselect";
import { useState } from "react";

function App() {
  const [selected, setSelected] = useState([]);

  const data = [
    { label: 'Africa', value: 'Abidjan' },
    { label: 'Africa', value: 'Accra' },
    { label: 'Africa', value: 'Addis_Ababa' },
    { label: 'Africa', value: 'Algiers' },
    { label: 'Africa', value: 'Asmara' },
  ];

  return (
      <div>
        <Multiselect
            placeholder={'Select value'}
            options={data}
            selectedOptions={selected}
            onSelectionChange={setSelected}
        />
      </div>
  );
}

export default App;
