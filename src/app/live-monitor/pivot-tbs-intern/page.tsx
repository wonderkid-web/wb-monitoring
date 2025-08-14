import { mockPivotTBSIntern } from "@/lib/mockPivot";
import dynamic from "next/dynamic";

const PivotTableUI = dynamic(() => import("react-pivottable/PivotTableUI"), { ssr: false });
import "react-pivottable/pivottable.css";

export default function PivotTBSInternPage() {
  const [state, setState] = React.useState({ data: mockPivotTBSIntern });

  return (
    <div className="p-4">
      <PivotTableUI
        data={state.data}
        onChange={s => setState(s)}
        {...state}
      />
    </div>
  );
}
