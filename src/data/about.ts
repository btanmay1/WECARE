export type HostInstituteData = {
  name: string;
  establishedYear: number;
  overview: string;
  highlights: string[];
};

/**
 * Introductory conference copy and host institute details.
 * (All text is sourced from the WECARE 2027 planning prompt.)
 */
export const aboutIntroText = `Water is essential not only for sustaining life but for immediate well-being and public health, and sustainable development is impossible without adequate freshwater of sufficient quality. Demand for water is rising sharply due to urbanization, population growth, industrialization, and agricultural and energy needs, even as global water deficits grow and are expected to worsen with climate change. Over-extraction of groundwater stresses aquifers and creates environmental and social problems. Safe drinking water, sanitation, and hygiene remain essential challenges for all societies, while floods and droughts — intensified by climate change — continue to disrupt the distribution of the world's water resources. Sustainable, climate-resilient water management is therefore central to national development. WECARE 2027 brings together water resources engineers, environmental professionals, researchers, and academicians to share research and ideas across hydraulics, hydrology, water resources management, climate change, environment, and the circular economy.`;

export const hostInstitute: HostInstituteData = {
  name: "Thapar Institute of Engineering and Technology (TIET), Patiala",
  establishedYear: 1956,
  overview:
    "Thapar Institute of Engineering and Technology (TIET) was established in 1956 and is today recognized amongst the leading institutions of the country. As a result of the inspiring vision and perseverance of the founders, TIET has steadily and impressively grown in size and activities during the last seven decades of its existence. Keeping pace with emerging global standards, globalization, and advanced technology, Thapar Institute offers education ecosystems with quality learning, ranked and recognized worldwide. Our rankings are by the foremost global educational ranking organizations. TIET has consistently been ranked amongst the top 30 engineering institutions in the annual National Rankings (NIRF). The Institution is accredited as an A++ Institution (only the top 4% of Universities fall in this category) by the National Assessment and Accreditation Council (NAAC). In addition, eligible programs are also NBA and ABET-accredited. Presently, TIET is among the few top Indian universities that feature in the top 500 of Times Higher Education and QS world subject rankings. TIET's teaching and learning practices emphasize student-centric learning and the outcomes-based and project-led approaches that bring out the best in each student. The diverse programs in Engineering, Sciences, Management, and Liberal Arts aim to develop the quality of mind, ethical standards, social awareness, and global perspectives.",
  highlights: [
    "Established: 1956",
    "Recognized among India’s leading institutions (top 30 engineering in NIRF)",
    "NAAC A++ accreditation (top 4% of Indian universities)",
    "NBA/ABET accreditation for eligible programs",
    "Top 500 in Times Higher Education and QS world subject rankings",
    "Student-centric, outcomes-based, project-led learning across disciplines",
  ],
};

