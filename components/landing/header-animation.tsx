export function HeaderAnimation() {
  return (
    <div className="px-6 pb-3 pt-[3.75rem] sm:pt-[4.25rem]">
      <iframe
        id="header-animation"
        src="/header-animation/index.html"
        title="Header animation"
        loading="eager"
        tabIndex={-1}
        className="pointer-events-none block h-[190px] w-full border-0 bg-transparent sm:h-[220px]"
        style={{ colorScheme: "light" }}
      />
    </div>
  );
}
