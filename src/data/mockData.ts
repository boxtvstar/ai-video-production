export interface Project {
  id: string;
  title: string;
  category: string;
  duration?: string;
  thumbnail: string;
  description?: string;
  layout: 'wide' | 'tall' | 'normal';
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export const projects: Project[] = [
  {
    id: "1",
    title: "Neo-Tokyo 2099",
    category: "AI Generation",
    duration: "0:45",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbOh1i9LutOAuGw4w50kIgBisLINJOxlye7Bkp_qfnQ5tZAp3catnE-s0F0iKlAopmASSTWAZJutgdQgtNq_4Oh1LcpQJEgHsqzaZPzdEiWUCcXWJ-06Nr_TNf69r6Q9RbgBYEHuFQkaMRjd95272R53LcmESsnqSkFu9JHalf5KkRrFioIsx7pwaJgsM9meE_4XxDLaKVWYvT4NB0U3DTeSDsPM78rOZf8ONHXWYvXbTorl07yPBK39WwCpnzlUq3dx61HnixJnM",
    layout: "wide"
  },
  {
    id: "2",
    title: "Fluidity",
    category: "Abstract VFX",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxOQJVuYNnYqQsj1MAD_syMUmG4Xuqc6Y5qvDM4O9MRRG6a_Qq_mJiwAjIa2ZeO09NCaBqWUOqCbVtv5sSjGS8UAuzD7YZ0OuTb8nTrcCC6HBeeY6dis0_MuySHbQCHO3p5Zj7IKtQaoyACUF9TD60pBJ3v-60Ah8t1V2m7f53xZZonS_8NV35bL3xvDdjZylCC_w3r4p-bU7PYeo10VdT-zK_nIfRoR6nv0NwH3_wZKsnDpg9p1yfaUdKjMoRorwIf2KCHshJVBU",
    layout: "tall"
  },
  {
    id: "3",
    title: "The Last Frontier",
    category: "Narrative Short",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuBGbNHrJvZg3e5UURf64nNs3LuQFFWqPwEeuBGCxF8MTUAc0ixsmsRNr8H7t9_Zi72VMtXl_VrctejH6qK7Uoz-cMyolbbQfxAZIPtWPkFQgFgXD3LERxIz30DhazRRDVUYOQqjE9IrbB6-CP7L6KVTzgaAnzhtwtgGVXmf2SHuoWSBSXSRG5YoeRZ4nQa7iFslvlfw2B-0UkFtNZWh-9olyFXuMHX1KPavI_EqtwoTUBPekj2Bk5jp-mMM12QBAXxvAknQrY-LcqM",
    layout: "normal"
  },
  {
    id: "4",
    title: "Neural Core",
    category: "Commercial",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuAftDE1kWNtrXKX_pWH7EwRKas0cX5oUAtWmyMb6kGqVfeHFX8sSRJj9qIkdHHoNNdcd1Q2xSk4PMR_rApnFoKNFBJuw7Xhi2lD0ZM5Nve9e6hkuSy0wbiQR0R_K-p6OHdQoep382pIrEY_-i4xdx1w4cI2K5yrtqanahtgZND_6HHtpOpREoGWXmvM1tzaD3vVDcUiXeiBR69cbKogRCgJbyZq9wXwtbizVJVQsU1n42wcRp22J4-bazIvaq6q_nH_HEW03ElnfY8",
    layout: "normal"
  },
  {
    id: "5",
    title: "Origins of Silence",
    category: "Concept Art",
    thumbnail: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoIP_v0cV_Z8azXj2kbA18HDQqNdiy_uqvPeG-ikXgJLGCj9k5iGN767OnF4JlAYePTW34HFy55CEK15RYVlbNyTW62viwps_a417xR_EFhlyZG0Pe0u18xe8XQCVv6wRtLlPm-SV9QV8FsiKddi3LBTteCC5NMXPyAlhfVwLWeoUZC-U3RHzOMSkbaoqM_9hSNqkUEnTv_xZYPTeg8ucyScgM-w1yaniyTNe2L517mUozfbxZxm1J0JwuJa6-nyPeAx13aFe3ZKg",
    layout: "wide"
  }
];

export const services: Service[] = [
  {
    id: "1",
    title: "AI Generation",
    description: "Custom LLM and diffusion model training tailored for high-end cinematic outputs. Transforming scripts into photo-realistic sequences.",
    icon: "auto_awesome",
    features: ["Latent Video Diffusion", "Custom Character Consistency", "High-fidelity Upscaling"]
  },
  {
    id: "2",
    title: "VFX & Compositing",
    description: "Industry-standard visual effects combined with AI-enhanced rotoscoping and inpainting for seamless realism.",
    icon: "flare",
    features: ["Digital Matte Painting", "3D Scene Integration", "Particle Simulations"]
  },
  {
    id: "3",
    title: "Motion Graphics",
    description: "Dynamic identity systems and UI animations that breathe life into abstract concepts and digital products.",
    icon: "motion_photos_on",
    features: ["Procedural Animation", "FUI/HUD Design", "Dynamic Typography"]
  }
];
