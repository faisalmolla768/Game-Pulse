export async function getMoments() {
  const res = await fetch("/api/moments");

  if (!res.ok) {
    throw new Error("Failed to fetch moments");
  }

  return res.json();
}

export async function getMyMoments() {
  const res = await fetch("/api/my-moments");

  if (!res.ok) {
    throw new Error("Failed to fetch your moments");
  }

  return res.json();
}

export async function createMoment(moment: any) {
  const res = await fetch("/api/moments", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(moment),
  });

  if (!res.ok) {
    throw new Error("Failed to create moment");
  }

  return res.json();
}
export async function deleteMoment(id: string) {
  const res = await fetch(`/api/moments?id=${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete moment");
  }

  return res.json();
}
