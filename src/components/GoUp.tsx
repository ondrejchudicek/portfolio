import { useNavigationContext } from '../utils/Contexts';

export default function GoUp() {
  return (
    <button
      className="h-fit w-fit cursor-pointer ml-auto overflow-visible"
      onClick={useNavigationContext().up}
    >
      |&nbsp;Back&nbsp;|
    </button>
  );
}
