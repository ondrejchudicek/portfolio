import { useNavigationContext } from '../utils/Contexts';

export default function GoUp() {
  return (
    <div
      className="w-20 h-10 absolute top-(--padding) right-(--padding)"
      onClick={useNavigationContext().up}
    >
      | Back |
    </div>
  );
}
