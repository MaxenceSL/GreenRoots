interface GoalProps {
	tree: string;
	ring: string;
    number: string;
    desc: string;
}

function Goal_label({ tree, ring, number, desc }: GoalProps) {
	return (
		<div className={`tree-trunk ${tree}`}>
			<div className={`ring ring-1 ${ring}`} />
			<div className={`ring ring-2 ${ring}`} />
			<div className={`ring ring-3 ${ring}`} />
			<div className={`ring ring-4 ${ring}`} />
			<div className={`ring ring-5 ${ring}`} />
			<div className={`ring ring-6 ${ring}`} />
			<div className={`ring ring-7 ${ring}`} />
			<div className={`ring ring-8 ${ring}`} />
			<div className={`ring ring-9 ${ring}`} />
			<div className={`ring ring-10 ${ring}`} />
			<div className={`ring ring-11 ${ring}`} />
			<div className={`ring ring-12 ${ring}`} />
			<div className={`ring ring-13 ${ring}`} />
			<div className={`ring ring-14 ${ring}`} />
			<div className={`ring ring-15 ${ring}`} />
			<div className="main-goals-info">
				<strong className="main-goals-info-strong">{number}</strong>
				<p className="main-goals-info-p">{desc}</p>
			</div>
		</div>
	);
}

export default Goal_label;
