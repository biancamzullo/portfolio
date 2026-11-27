// Conditions are part of every displayed statement; source mapping is in README.md.
export const mathematics = [
  {
    field: "Linear algebra",
    expression: "dim V = rank T + dim ker T",
    condition: "T: V → W linear; V finite-dimensional",
  },
  {
    field: "Discrete mathematics",
    expression: "Σ_{v∈V} deg(v) = 2|E|",
    condition: "finite undirected simple graph (V, E)",
  },
  {
    field: "Discrete mathematics",
    expression: "C(n,k) = n! / (k!(n−k)!)",
    condition: "n, k integers; 0 ≤ k ≤ n",
  },
  {
    field: "Number theory",
    expression: "a⁽ᵖ⁻¹⁾ ≡ 1 (mod p)",
    condition: "p prime; a ∈ ℤ; p does not divide a",
  },
  {
    field: "Abstract algebra",
    expression: "G / ker φ ≅ im φ",
    condition: "φ: G → H a group homomorphism",
  },
  {
    field: "Abstract algebra",
    expression: "|G| = [G:H] · |H|",
    condition: "G a finite group; H a subgroup of G",
  },
  {
    field: "Category theory",
    expression: "F(g ∘ f) = F(g) ∘ F(f)",
    condition: "F: C → D covariant; f: X → Y, g: Y → Z in C",
  },
  {
    field: "Category theory",
    expression: "id_B ∘ f = f = f ∘ id_A",
    condition: "f: A → B a morphism in a category",
  },
  {
    field: "Quantum computing",
    expression: "|ψ⟩ = α|0⟩ + β|1⟩",
    condition: "α, β ∈ ℂ; |α|² + |β|² = 1; computational basis",
  },
  {
    field: "Quantum computing",
    expression: "|Φ⁺⟩ = (|00⟩ + |11⟩) / √2",
    condition: "normalized two-qubit Bell state; computational basis",
  },
] as const;
