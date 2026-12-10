import { Check, X } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import './card-21.css';

export type DifferenceItem = { other: string; our: string };

export const differenceData: DifferenceItem[] = [
  { other: 'Unclear carrier payout', our: 'Review your rate and payout before accepting.' },
  { other: 'Hidden broker margins', our: 'Review the disclosed platform fee separately from any optional payout fee.' },
  { other: 'Freight passed between brokers', our: 'Submit your offer directly to the shipper.' },
  { other: 'Limited payment options', our: 'Choose a payout schedule for each load.' },
  { other: 'Separate factoring paperwork', our: 'Upload documents in the platform.' },
  { other: 'Multiple dispatch contacts', our: 'Contact one operations team, 24/7.' },
];

export default function ComparisonCard({ data = differenceData }: { data?: DifferenceItem[] }) {
  return <div className="se-compare-frame">
    <Card className="se-compare-card">
      <CardContent className="se-compare-content">
        <table aria-label="Working with Smart Expedite" role="table">
          <thead role="rowgroup"><tr role="row">
            <th scope="col" role="columnheader">
              <span className="se-compare-title">What carriers deal with today</span>
              <Separator className="se-compare-rule" />
            </th>
            <th scope="col" role="columnheader">
              <span className="se-compare-title"><img src="/assets/header/logo.webp" alt="" width="46" height="32" />What Smart Expedite changes</span>
              <Separator className="se-compare-rule" />
            </th>
          </tr></thead>
          <tbody role="rowgroup">{data.map(({ other, our }) => <tr key={other} role="row">
            <th scope="row" role="rowheader"><span className="se-compare-item"><X aria-hidden="true" size={18} />{other}</span></th>
            <td role="cell"><span className="se-compare-item"><Check aria-hidden="true" size={19} />{our}</span></td>
          </tr>)}</tbody>
        </table>
      </CardContent>
    </Card>
  </div>;
}
