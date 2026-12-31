import { LuBrain } from "react-icons/lu";

export default function Overlay() {
  return (
    <div className="fixed inset-0 z--50 flex items-center justify-center bg-transparent bg-opacity-50">
      <LuBrain className="w-72 h-72 text-lime-500/20" />
    </div>
  );
}
