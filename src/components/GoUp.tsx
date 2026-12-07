import { useNavigationContext } from '../utils/Contexts';

export default function GoUp() {
  return (
    <button
      className="w-20 h-10 absolute top-(--padding) right-(--padding) cursor-pointer"
      onClick={useNavigationContext().up}
    >
      | Back |
    </button>
  );
}
