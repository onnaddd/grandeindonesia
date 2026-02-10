export default function OurTeam() {
    const teamMembers = [
        {
            name: "Budi Santoso",
            role: "Chief Executive Officer",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr-q-EQApoSdI9Dj-SpKXpyMZQ9XLC9pR8IeFv4G88cF6A9QRW7OQoQaAsXkTs8dCManX0cGp8zemCpt8djbZ3ltsjybEHoD6qcXfL4oB_4FgtCZvpxvwP8Ng8Dy6sq7_XbcQucC-tHZhOoXBhuuvbYx2omA5hYNSZWoG7V1RiGo9QA04VNKUttq3c-3WogFLWzAbsjJbLPMQQi3dEYyLKBaBddwdqbgDwkzxBQadQ2VdT5OCgbgsfxwSzxXy6NQFs7x_Taak8Msc"
        },
        {
            name: "Siti Aminah",
            role: "Chief Operating Officer",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8rZLqsidmyaWIuiW-DvYlpeXHIUDp8GcT6G404YKUrCtx3qxEUdChPwnFhv4e67HiYaE_e1xK8fVAbL4uYwo288jwx5kmY5LVGoQak23uVSCcWaz7kxb5GJL1Oom4pfTKQLswwVxR8U8lkIdG1LDMxebkjtK6SDr5uzZI82lsrZPs_kGR9CyDAYdT4870qkEEG9y_fpfxzbBAuAOq26Qa-6rGVlkhAjm19QXw6F-PwZOZLmGUERF4oB86qU7f41ahkCuegYD2wG8"
        },
        {
            name: "Agus Wijaya",
            role: "Head of Product",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB48wz0zdF4doVftVUCc0XeS4Q-4LiOhlvp26TZoIfaFLezNgoKgYhELjlxTyspuuEIkdTePF5u9f58KmWUQK8m2PoVCd9ifefeMK6lKWx6ZGM8kKkwpIGL37VTDJt3o2uVaXNBkl-YAOmtw3oD0f0bg_4bF2HBI5aT5pY0fhQGqSDje6S5rY1ycspr5wjwrCA1xlAdOM8QSNCD6NrrgR704PycJXT7z411WFELAIXF0IepHTOP7mnJ33sJxfDTLSOrmgbrc0cTpBw"
        },
        {
            name: "Dewi Lestari",
            role: "Marketing Director",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNj6RK6QRv033T3T8BtAVDfdizQdJnJOrykVOGLNpOoXVz4kHjZIa93WmqmxeKadSoSc37X_BYSb4JbBpsLBgFb8FZXKaBybt77w4gw3IgLXf2uGHBzQe52UfKlxzITsicZA2FILYnCOLXe5cMOQg9UoTExmpRHmSYn9uXz93SsUex2Fg9xXMsirCjZh9UQj9EzYt0Nh2q5Wu3tLvLUQkxORBCTSze6VvnrOGFL56VagYd2aU0kFP5CFfDBxJSmmONUgPFQXERz1k"
        },
        {
            name: "Eko Prasetyo",
            role: "Senior Developer",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLO4g84fjuM9RgUzb0GMSfJ7Nc993bIoPBU-csyPWLH-cQTJqH397-iCG4BhDpop5Tf7eKBwLjC0zJ_ZaAjIsjfJvLDZCW4w0YJYPgs4ze_IxuqI4qyziHkxPZ8AoOVb7B-tV_cgYqiffCy3nllQFrLcPEE4oyMYQsK6qFLp4GMrX6SBQ56qoAJOIOtdgCReWdKV5xh4-yP9A_v8SQzlilzYRo-jzraB0OUWVw4yYIqJZKjmiRdpcNCdWf7q68HjIq8DR-gxYP5CU"
        },
        {
            name: "Rina Wulandari",
            role: "UX Designer",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCpCVsFeIs8HrK-SUpLowiP0l_J3r4mslIQMft9IFxLpwWM8q-szBYs7n1dcYO9cY863I9Dyp8e9U1G0CrAub42lYOqge8F_x_MJRtfmD6RTn02sh-I_kEzBeYX4PxlQFVTrIxygrc29KcdjUgXbtpEKFGpatVXaL1LVGcyqTNrWlcrhZzma8Yjg_RRL2EueyZlftELh7DkDPamAFYciAawium9BfcavmD-BhAd61xNCsHtyqmS1zNK1MHdyHclMsRUYVci-N4eKsA"
        },
        {
            name: "Hendra Gunawan",
            role: "Business Analyst",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWfE2Som1BU48RdFqHIzfXvu_mwdFKOSP7q3QDqb_X9QJwjn8KoQ_q6iV4Pza8PM1I15Gw0EW_IftzRqkV_y3EXLcRINZE99ple5qEuG2h_m8tOFzoWDeKyOfEmaUVJH5xnRPVjytzGa6z-tfkNTurwQozYzS6nVMnuudq16SOfbagE-8ppAlL2JCFN9r6DF9QDd-QFd1j5HGgkao9aiqSGETzF2jWxZAqGvcS7l2vgf7IshBEmy7NCICuuTubpgBzYG6QH5u8kZg"
        },
        {
            name: "Maya Sari",
            role: "HR Manager",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4o6xVqrp_sT1AVLrfd6b_Xusbh67k2TRCpjyzCYBwE9YnqU_qYxUra7gDXVi-AeUoEFlrqijtPnOGH55qSJMDyXlMQqTm_5NhRbSbpkVuM_9CEqoxcsVjKlLA6zEr4MbXWNioVtBkAUvxd-PEnYiaSM-I4eXKMrHWi_HyjKGBWYrKmFcryi98xlP0fKwrgEdc3DMfAs2JXSO_oFgdLW55lhPdDkVw-tf8nzH2fKXXb33Zji3vbrVX0kfIKZC9UgPuzHRdnFd5W28"
        }
    ];

    return (
        <div className="flex-grow">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
                {/* Header Section */}
                <div className="mb-12 sm:mb-16 max-w-2xl">
                    <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
                        Meet Our Team
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                        The brilliant minds behind our innovative solutions. We are a diverse group of individuals committed to excellence.
                    </p>
                </div>
                {/* Team Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="group bg-white dark:bg-[#2d221c] p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 dark:border-[#3a2e28]">
                            <div className="flex flex-col items-center text-center">
                                <div className="relative w-32 h-32 mb-6 rounded-full overflow-hidden ring-4 ring-background-light dark:ring-background-dark group-hover:ring-primary/20 transition-all">
                                    <div
                                        className="w-full h-full bg-cover bg-center"
                                        style={{ backgroundImage: `url('${member.image}')` }}
                                        title={`Portrait of ${member.name} - ${member.role}`}
                                    ></div>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{member.name}</h3>
                                <p className="text-primary text-sm font-medium mb-4">{member.role}</p>
                                <a className="inline-flex items-center gap-2 text-slate-500 hover:text-[#0077b5] dark:text-slate-400 dark:hover:text-[#0077b5] transition-colors text-sm font-medium" href="#">
                                    <span className="material-symbols-outlined text-[20px]">work</span>
                                    <span>Connect</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
