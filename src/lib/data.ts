import {
  initialProfile,
  initialSkillCategories,
  initialProjects,
  initialExperiences,
  initialCertifications,
  initialArticles,
} from "./portfolio-data";

export async function getProfileData() {
  return initialProfile;
}

export async function getSkillCategories() {
  return initialSkillCategories.map((c, idx) => ({
    id: `cat-${idx}`,
    ...c,
  }));
}

export async function getProjects() {
  return initialProjects.map((p, idx) => ({
    id: `proj-${idx}`,
    ...p,
  }));
}

export async function getProjectBySlug(slug: string) {
  return initialProjects.find((p) => p.slug === slug) || null;
}

export async function getExperiences() {
  return initialExperiences.map((exp, idx) => ({
    id: `exp-${idx}`,
    ...exp,
  }));
}

export async function getCertifications() {
  return initialCertifications.map((c, idx) => ({
    id: `cert-${idx}`,
    ...c,
  }));
}

export async function getArticles() {
  return initialArticles.map((a, idx) => ({
    id: `art-${idx}`,
    createdAt: new Date("2026-01-15T00:00:00Z"),
    ...a,
  }));
}

export async function getArticleBySlug(slug: string) {
  const article = initialArticles.find((a) => a.slug === slug);
  if (!article) return null;
  return {
    id: `art-${article.slug}`,
    createdAt: new Date("2026-01-15T00:00:00Z"),
    ...article,
  };
}
