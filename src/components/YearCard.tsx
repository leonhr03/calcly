import { Link } from 'react-router'

type Props = {
  year: string
}

function YearCard({year}: Props) {
  return (
    <div className="p-3 rounded-xl bg-gray-900 flex flex-col gap-2">
      <p className="text-2xl font-bold">{year}</p>
      <div className="flex flex-row justify-between items-center">
        <p className="text-xs font-bold">X Aufgaben</p>
        <Link to={`/exam/${year}`} className="text-xs text-red-500">Alle ansehen {"->"}</Link>
      </div>
    </div>
  )
}

export default YearCard
