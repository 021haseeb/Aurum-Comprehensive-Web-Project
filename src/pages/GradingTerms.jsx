/* eslint-disable no-unused-vars */
import React from 'react'

function GradingTerms() {
    return (
        <div className="px-4 lg:px-28 2xl:px-32  pb-20 my-10">
            <h1 className="text-[55px] font-semibold text-[#FEBA12] my-5 text-center capitalize">
                Grading Terms
            </h1>
            <p className='text-white text-lg'>
                At Aurum Digital Assets, we believe in providing our customers with complete transparency and authenticity when it comes to the condition and quality of our memorabilia. To ensure the utmost accuracy and credibility, we get our items graded from reputable grading companies, including PSA (Professional Sports Authenticator), BGS (Beckett Grading Services), SGC (Sportscard Guaranty Corporation) and more. These companies are recognized as leaders in the industry, and their grading expertise is highly respected among collectors and enthusiasts worldwide.
            </p>
            <h1 className="text-[35px] font-semibold text-[#FEBA12] my-5  capitalize">
                PSA (Professional Sports Authenticator)
            </h1>
            <p className='text-white text-lg my-10'>
                PSA was founded in 1991 and quickly established itself as one of the pioneers in sports card grading. With a team of experienced experts, PSA employs a meticulous grading process, utilizing advanced technology and industry-standard criteria to assess the condition of cards and memorabilia. Their grading scale includes:
            </p>
            <p>
                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                    <li >Gem Mint (GM): A virtually perfect item exhibiting pristine corners, edges, and surface. Flawless in every aspect.</li>
                    <li >Mint (MT): A superbly preserved item, with only minor flaws visible upon close inspection.</li>
                    <li >Near Mint-Mint (NM-MT): Approaching perfection but may have very minor imperfections not immediately noticeable.</li>
                    <li >Excellent-Mint (EX-MT): Very minor flaws visible upon close inspection, but still considered exceptional.</li>
                    <li >Excellent (EX): Some visible wear or surface imperfections but retains its original appeal.</li>
                </ul>
            </p>
            <h1 className="text-[35px] font-semibold text-[#FEBA12] my-5 capitalize">
                BGS (Beckett Grading Services)
            </h1>
            <p className='text-white text-lg'>
                BGS was established in 1999 and has since become a prominent name in the grading industry. Known for its distinctive subgrade system, BGS provides a comprehensive evaluation of cards and memorabilia, considering centering, corners, edges, and surface condition. Their grading scale includes:
            </p>
            <p>
                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white">
                    <li >BGS 10 Pristine: A virtually flawless item with four subgrades of 10 (Gem Mint) across all criteria.</li>
                    <li >BGS 9.5 Gem Mint: Nearly flawless with at least three subgrades of 9.5 and the fourth subgrade no lower than 9.</li>
                    <li >BGS 9 Mint: Minimal flaws visible upon close inspection, earning subgrades of 9 in most criteria.</li>
                </ul>
            </p>

            <h1 className="text-[30px] font-semibold text-[#FEBA12] my-5 capitalize">
                SGC (Sportscard Guaranty Corporation)
            </h1>
            <p className='text-white text-lg'>
                SGC boasts a long-standing history, founded in 1998, and has earned a strong reputation for its expertise in grading sports cards. SGC employs a three-tier grading system, with their grading scale including:
                <ul className="ps-5 mt-2 space-y-1 list-decimal list-inside text-white capitalize">
                    <li >SGC 100 Pristine: A nearly perfect item with no noticeable imperfections.</li>
                    <li >SGC 98 Gem Mint: Nearly flawless with only minor imperfections under close examination.</li>
                    <li >SGC 96 Mint: Slight surface wear or minor imperfections visible upon close inspection.</li>
                </ul>
                <br />
                <p>
                    By partnering with PSA, BGS, and SGC, and such well-known grading companies, we aim to provide our customers with the assurance that our memorabilia undergoes strict and professional grading, making them valuable additions to any collection. These trusted grading companies lend their expertise to preserve the integrity and value of the memorabilia we offer, reflecting our commitment to excellence in the world of digital collectibles.
                </p>
            </p>
        </div>
    )
}

export default GradingTerms