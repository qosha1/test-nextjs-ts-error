// Deliberate TS error: wrong type assignment
const count: string = 42;

export default function Home() {
  return <div><h1>Hello World</h1><p>{count}</p></div>
}
