import { useState } from 'react';
import Title from './Title';
import { useSetContentContext } from '../utils/Contexts';
import { Content } from '../utils/Types';

function Card({
  image,
  onClick,
  title,
  desc,
}: {
  image: string;
  onClick: () => void;
  title: string;
  desc: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative w-full aspect-square flex flex-col p-10 gap-y-5`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center brightness-30"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="relative z-10 text-2xl text-left">{title}</div>
      <div className="relative z-10 text-left">{isHovered && desc}</div>
    </div>
  );
}

function Grid() {
  const setContent = useSetContentContext();

  return (
    <div className="w-full grid grid-cols-2 gap-10">
      <Card
        image="/images/ph.jpg"
        onClick={() => setContent(Content.projectDetails)}
        title="ahgiogaopfd"
        desc="ahvbjhdsbva fvgahsiougdvuhjgadsk  vaigs dovgag"
      />
      <Card
        image="/images/ph.jpg"
        onClick={() => {}}
        title="ahgiogaopfd"
        desc="ahvbjhdsbva fvgahsiougdvuhjgadsk  vaigs dovgag"
      />
      <Card
        image="/images/ph.jpg"
        onClick={() => {}}
        title="ahgiogaopfd"
        desc="ahvbjhdsbva fvgahsiougdvuhjgadsk  vaigs dovgag"
      />
      <Card
        image="/images/ph.jpg"
        onClick={() => {}}
        title="ahgiogaopfd"
        desc="ahvbjhdsbva fvgahsiougdvuhjgadsk  vaigs dovgag"
      />
      <Card
        image="/images/ph.jpg"
        onClick={() => {}}
        title="ahgiogaopfd"
        desc="ahvbjhdsbva fvgahsiougdvuhjgadsk  vaigs dovgag"
      />
      <Card
        image="/images/ph.jpg"
        onClick={() => {}}
        title="ahgiogaopfd"
        desc="ahvbjhdsbva fvgahsiougdvuhjgadsk  vaigs dovgag"
      />
      <Card
        image="/images/ph.jpg"
        onClick={() => {}}
        title="ahgiogaopfd"
        desc="ahvbjhdsbva fvgahsiougdvuhjgadsk  vaigs dovgag"
      />
    </div>
  );
}

export default function ProjectList({ title }: { title: string }) {
  return (
    <div className="w-full max-w-200 h-fit flex flex-col gap-y-1 p-(--padding)">
      <Title>{title}</Title>
      <Grid />
    </div>
  );
}
