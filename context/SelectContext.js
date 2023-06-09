import { createContext, useState } from "react";

export const Scontext = createContext({
  id: 0,
  setIds: (id) => {},
});
export default function SelectContext({ children }) {
  const [id, setId] = useState("");
  function setIds(id) {
    setId(id);
  }
  const ctx = {
    id: id,
    setIds: setIds,
  };
  return <Scontext.Provider value={ctx}>{children}</Scontext.Provider>;
}
