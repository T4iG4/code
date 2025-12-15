import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Member } from '../data/mockData';
import { X } from 'lucide-react';

interface MemberFilterProps {
  members: Member[];
  selectedMember: Member | null;
  onSelectMember: (member: Member | null) => void;
}

export function MemberFilter({ members, selectedMember, onSelectMember }: MemberFilterProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>👤 メンバー別で探す</span>
          {selectedMember && (
            <button
              onClick={() => onSelectMember(null)}
              className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
            >
              <X className="w-4 h-4" />
              クリア
            </button>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {members.map((member) => (
            <button
              key={member.id}
              onClick={() => onSelectMember(selectedMember?.id === member.id ? null : member)}
              className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                selectedMember?.id === member.id
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-orange-300 hover:bg-orange-50/50'
              }`}
            >
              <Avatar className="w-12 h-12">
                <AvatarImage src={member.avatar} alt={member.name} />
                <AvatarFallback>{member.name[0]}</AvatarFallback>
              </Avatar>
              <div className="text-center">
                <p className="text-sm">{member.name}</p>
                <Badge variant="secondary" className="mt-1 text-xs">
                  {member.restaurantCount}軒
                </Badge>
              </div>
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
