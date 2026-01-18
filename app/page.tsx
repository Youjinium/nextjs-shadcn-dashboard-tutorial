import { Button } from "@/components/ui/button"
import General from "@/components/Cards/General"
import {
  Card,
} from "@/components/ui/card"
import Calendar from "@/components/Cards/Calendar"
import TableDemo from "@/components/Cards/Table"

export default function Home() {
  return <div className="grid gap-[32px]">
    <div className="grid grid-cols-2 gap-[32px]">
      <General />
      <div className="grid gap-[32px]">
        <Calendar />
      </div>
    </div>
    <div className="grid grid-cols-3 gap-[32px]">
        <Card className="p-[32px] h-[300px] overflow-y-scroll">
          <TableDemo />
        </Card> 
        <Card className="h-[300px]"/>
        <Card className="h-[300px]"/>
      </div>
  </div>
}
