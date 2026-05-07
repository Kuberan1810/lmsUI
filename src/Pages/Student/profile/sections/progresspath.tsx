import { TickCircle, Lock, Award, More } from 'iconsax-react';
import { DownloadIcon } from 'lucide-react';

interface ProgressPathProps {
    currentStep?: number;
}

const ProgressPath = ({ currentStep = 4 }: ProgressPathProps) => {
    const stepTitles = [
        "Enrollment",
        "Month 1: Fundamentals",
        "Month 2: Core Concepts",
        "Month 3: Advanced Topics",
        "Final Assessment",
        "Course Completed",
        "Certificate"
    ];

    const steps = stepTitles.map((title, index) => {
        const id = index + 1;
        let state: 'completed' | 'current' | 'upcoming' = 'upcoming';
        let status = 'Upcoming';

        if (id < currentStep) {
            state = 'completed';
            status = 'Completed';
        } else if (id === currentStep) {
            state = 'current';
            status = 'In Progress';
        } else {
            state = 'upcoming';
            status = id === 7 ? 'Locked' : 'Upcoming';
        }

        return { id, title, status, state };
    });

    const getStepIcon = (step: any) => {
        const isUpcoming = step.state === 'upcoming';
        const isCurrent = step.state === 'current';
        const iconColor = isUpcoming ? '#808080' : '#FFFFFF';

        switch (step.id) {
            case 4:
                return <More size={20} variant="Outline" color={iconColor} />;
            case 5:
                return <Lock size={20} variant="Outline" color={iconColor} />;
            case 7:
                return <Award size={20} variant="Outline" color={iconColor} />;
            default:
                return <TickCircle size={20} variant="Outline" color={iconColor} />;
        }
    };

    return (
        <div className="boxStyle mb-5 overflow-hidden">
            <div className="flex items-center justify-between mb-8 sm:mb-12">
                <h2 className="text-[#333333] dark:text-white font-bold text-[18px] sm:text-[14px] tracking-[0.15em] uppercase">
                    Visual Progress Path
                </h2>
                <div>
                    <span className="bg-[#2A9A46]/10 dark:bg-[#00B69B15] text-[#2A9A46] text-[12px] sm:text-[11px] font-bold px-4 py-1.5 rounded-full uppercase tracking-wider flex items-center gap-1.5">
                        Active Session
                    </span>
                </div>
            </div>

            <div className="relative mb-10 overflow-x-auto scrollbar-hide pb-4">
                <div className="min-w-[800px] px-4">
                    <div className="absolute top-[26px] left-[60px] right-[60px] h-[2px] -z-0">
                        <div className="flex w-full h-full">
                            {steps.map((_, index) => {
                                if (index === steps.length - 1) return null;
                                const isCompleted = steps[index].state === 'completed' && steps[index + 1].state !== 'upcoming';
                                const isDashed = steps[index + 1].state === 'upcoming';

                                return (
                                    <div
                                        key={index}
                                        className={`flex-1 h-[2px] transition-all duration-500 ${isDashed
                                            ? 'border-t-2 border-dashed border-[#D0D2D6] dark:border-[#4B4B4B]'
                                            : 'bg-[#F67300]'
                                            }`}
                                    />
                                );
                            })}
                        </div>
                    </div>

                    <div className="flex justify-between relative z-10">
                        {steps.map((step) => {
                            const isUpcoming = step.state === 'upcoming';
                            const isCurrent = step.state === 'current';
                            const isCompleted = step.state === 'completed';

                            return (
                                <div key={step.id} className="flex flex-col items-center w-[120px] py-2">
                                    <div
                                        className={`w-[48px] h-[48px] rounded-[12px] flex items-center justify-center transition-all duration-500 ${isCompleted || isCurrent
                                            ? 'bg-[#F67300] scale-100'
                                            : 'bg-[#D0D2D6] dark:bg-[#4B4B4B] scale-90'
                                            } ${isCurrent ? 'ring-6 ring-[#F6730015] dark:ring-[#F6730010]' : ''}`}
                                    >
                                        {getStepIcon(step)}
                                    </div>

                                    <div className="mt-5 text-center px-1">
                                        <p className={`text-[14px] font-bold leading-tight mb-1.5 min-h-[32px] flex items-center justify-center ${isUpcoming
                                            ? 'text-[#0B1C30]/40 dark:text-[#A3A3A3]'
                                            : 'text-[#0B1C30] dark:text-white'
                                            }`}>
                                            {step.title}
                                        </p>
                                        <p className={`text-[12px] font-bold tracking-wide ${isCompleted
                                            ? 'text-[#F67300]'
                                            : isCurrent
                                                ? 'text-[#005F0B]'
                                                : 'text-[#727780] dark:text-[#626262]'
                                            }`}>
                                            {step.status}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 sm:gap-4 ">
                <button className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#F67300] text-white px-[28px] py-[10px] rounded-[16px] text-[16px] font-bold transition-all hover:translate-y-[-2px] active:translate-y-[0px] cursor-pointer group">
                    <DownloadIcon size={20} className="transition-transform group-hover:scale-110" />
                    Download Sample
                </button>
                <button
                    disabled={currentStep < steps.length}
                    className={`w-full sm:w-auto flex items-center justify-center gap-2.5 px-[28px] py-[10px] rounded-[15px] text-[16px] font-bold transition-all ${currentStep >= steps.length
                        ? "bg-[#F67300] text-white hover:bg-[#E66900] cursor-pointer"
                        : "bg-[#F4F4F4] dark:bg-[#3B3B3B] text-[#BDBDBD] dark:text-[#626262] cursor-not-allowed"
                        }`}
                >
                    <Award size={20} variant="Outline" color="currentColor" />
                    {currentStep >= steps.length ? "Download Official Certificate" : "Claim Official Certificate"}
                </button>
            </div>
        </div>
    );
};

export default ProgressPath;