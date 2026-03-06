import { User } from "better-auth";

type Props = {
  user: User;
};

export default function UserCard({ user }: Props) {
  const { name, email, createdAt } = user;
  const date = new Date(createdAt).toLocaleDateString();

  return (
    <div className="text-primary border-2 border-primary rounded-xl p-4 font-medium flex flex-col gap-1">
      <p className="flex items-center gap-1">
        <span>Nume:</span>
        <span className="text-zinc-400">{name}</span>
      </p>
      <p className="flex items-center gap-1">
        <span>Email:</span>
        <span className="text-zinc-400">{email}</span>
      </p>
      <p className="flex items-center gap-1">
        <span>Data creării:</span>
        <span className="text-zinc-400">{date}</span>
      </p>
    </div>
  );
}
