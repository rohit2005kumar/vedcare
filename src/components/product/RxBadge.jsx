import { Badge } from '../ui/Badge'

export function RxBadge({ required }) {
  if (!required) return <Badge tone="teal">OTC</Badge>
  return <Badge tone="amber">Rx required</Badge>
}
