export type University = {
  name: string;
  country: "Australia";
  logo: string;
  url: string;
  logoKind: "downloaded-logo";
  logoSource: string;
};

const downloadedLogoSource =
  "Downloaded from Google's favicon service using the university's official domain.";

export const australianUniversities: University[] = [
  {
    name: "University of Melbourne",
    country: "Australia",
    logo: "/universities/logos/university-of-melbourne.png",
    url: "https://www.unimelb.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "University of Sydney",
    country: "Australia",
    logo: "/universities/logos/university-of-sydney.png",
    url: "https://www.sydney.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "UNSW Sydney",
    country: "Australia",
    logo: "/universities/logos/unsw-sydney.png",
    url: "https://www.unsw.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "Australian National University",
    country: "Australia",
    logo: "/universities/logos/australian-national-university.png",
    url: "https://www.anu.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "Monash University",
    country: "Australia",
    logo: "/universities/logos/monash-university.png",
    url: "https://www.monash.edu/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "University of Queensland",
    country: "Australia",
    logo: "/universities/logos/university-of-queensland.png",
    url: "https://www.uq.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "University of Western Australia",
    country: "Australia",
    logo: "/universities/logos/university-of-western-australia.png",
    url: "https://www.uwa.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "University of Adelaide",
    country: "Australia",
    logo: "/universities/logos/university-of-adelaide.png",
    url: "https://www.adelaide.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "University of Technology Sydney",
    country: "Australia",
    logo: "/universities/logos/university-of-technology-sydney.png",
    url: "https://www.uts.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "RMIT University",
    country: "Australia",
    logo: "/universities/logos/rmit-university.png",
    url: "https://www.rmit.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "Deakin University",
    country: "Australia",
    logo: "/universities/logos/deakin-university.svg",
    url: "https://www.deakin.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
  {
    name: "Macquarie University",
    country: "Australia",
    logo: "/universities/logos/macquarie-university.png",
    url: "https://www.mq.edu.au/",
    logoKind: "downloaded-logo",
    logoSource: downloadedLogoSource,
  },
];

export const australianUniversityNames = australianUniversities.map((university) => university.name);
