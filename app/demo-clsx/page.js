import clsx from 'clsx';

export default function Page() {
    let status = "paid";
    return (
        <>
            <div className={clsx(
                'w-64 h-64',
                {
                'bg-gray-100 text-gray-500': status === 'pending',
                'bg-green-500 text-white': status === 'paid',
                },
            )} />
        </>
    )
}