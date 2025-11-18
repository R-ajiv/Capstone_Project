import astragalus_img from "./3astragalus.jpg";
import mushrooms_img from "./3mushrooms.jpg";
import ashwagandha_img from "./3ashwagandha.jpg";
import elderberry_img from "./3Elderberry.jpg";
import garlic_img from "./3garlic.jpeg";
import echinacea_img from "./3Echinacea.jpg";
import thyme_img from "./2thyme.jpg";
import chamomile_img from "./Chamomile.jpg";
import rosemary_d_img from "./rosemary.jpg"; // Ensure this path is correct

let new_collections = [
    {
        id: 12,
        name: "Boosts immune function and helps the body adapt to stress.",
        image: astragalus_img,
        commonName: "Astragalus",
        scientificName: "Astragalus membranaceus",

    },
    {
        id: 35,
        name: "Rich in beta-glucans to support immune health.",
        image: mushrooms_img,
        commonName: "Mushrooms",
        scientificName: "Agaricus bisporus",

    },
    {
        id: 14,
        name: "Helps reduce stress and enhance immunity.",
        image: ashwagandha_img,
        commonName: "Ashwagandha",
        scientificName: "Withania somnifera",

    },
    {
        id: 8,
        name: "Supports respiratory health and boosts the immune system.",
        image: elderberry_img,
        commonName: "Elderberry",
        scientificName: "Sambucus nigra",

    },
    {
        id: 15,
        name: "Contains allicin, known for its immune-boosting properties.",
        image: garlic_img,
        commonName: "Garlic",
        scientificName: "Allium sativum",

    },
    {
        id: 2,
        name: "Helps to fight infections and supports immune defense.",
        image: echinacea_img,
        commonName: "Echinacea",
        scientificName: "Echinacea purpurea",

    },
    {
        id: 17,
        name: "A natural antiseptic for skin care.",
        image: thyme_img,
        commonName: "Thyme",
        scientificName: "Thymus vulgaris",

    },
    {
        id: 28,
        name: "Soothes the skin and reduces inflammation.",
        image: chamomile_img,

        commonName: "Chamomile",
        scientificName: "Matricaria chamomilla",

    },
    {
        id: 33,
        name: "Rosemary (Contains antioxidants that support immune function)",
        image: rosemary_d_img,
        commonName: "Rosemary",
        scientificName: "Salvia rosmarinus"
    }
    ,

];

export default new_collections;
