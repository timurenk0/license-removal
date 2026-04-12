export default function StartButton({ students }: { students: string[] | undefined }) {
  const handleClick = () => {
    console.log(students);
  };

  return (
    <button
      className={`text-white py-2 rounded-full mt-10 bg-teal-600`}
      onClick={handleClick}
      // disabled={isDisabled}
    >
      Start the process
    </button>
  )
}
