require("dotenv").config();
const mongoose = require("mongoose");
const Question = require("../models/Question");

const bioinformaticsQuestions = [
  {
    stem: "Which algorithm is most commonly used for global sequence alignment?",
    options: [
      { id: "A", text: "Smith-Waterman" },
      { id: "B", text: "Needleman-Wunsch" },
      { id: "C", text: "BLAST" },
      { id: "D", text: "ClustalW" },
    ],
    correctOptionId: "B",
  },
  {
    stem: "BLAST is primarily used for?",
    options: [
      { id: "A", text: "Protein folding prediction" },
      { id: "B", text: "Sequence similarity search" },
      { id: "C", text: "RNA secondary structure prediction" },
      { id: "D", text: "Protein-protein interaction mapping" },
    ],
    correctOptionId: "B",
  },
  {
    stem: "Which file format stores nucleotide or protein sequences?",
    options: [
      { id: "A", text: "FASTA" },
      { id: "B", text: "PDB" },
      { id: "C", text: "GFF" },
      { id: "D", text: "CSV" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which substitution matrix is most widely used for protein alignment?",
    options: [
      { id: "A", text: "PAM1" },
      { id: "B", text: "BLOSUM62" },
      { id: "C", text: "Jukes-Cantor" },
      { id: "D", text: "Manhattan distance" },
    ],
    correctOptionId: "B",
  },
  {
    stem: "Which database contains 3D protein structures?",
    options: [
      { id: "A", text: "UniProt" },
      { id: "B", text: "GenBank" },
      { id: "C", text: "PDB" },
      { id: "D", text: "Ensembl" },
    ],
    correctOptionId: "C",
  },
  {
    stem: "What does FASTA format contain?",
    options: [
      { id: "A", text: "Protein 3D structures" },
      { id: "B", text: "DNA or protein sequences" },
      { id: "C", text: "Metabolic pathways" },
      { id: "D", text: "Phylogenetic trees" },
    ],
    correctOptionId: "B",
  },
  {
    stem: "Which tool is most widely used for sequence similarity search?",
    options: [
      { id: "A", text: "BLAST" },
      { id: "B", text: "ClustalW" },
      { id: "C", text: "MAFFT" },
      { id: "D", text: "PSIPRED" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which database provides nucleotide sequences?",
    options: [
      { id: "A", text: "GenBank" },
      { id: "B", text: "PDB" },
      { id: "C", text: "SwissProt" },
      { id: "D", text: "KEGG" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which database specializes in protein structures?",
    options: [
      { id: "A", text: "UniProt" },
      { id: "B", text: "Ensembl" },
      { id: "C", text: "PDB" },
      { id: "D", text: "DDBJ" },
    ],
    correctOptionId: "C",
  },
  {
    stem: "Which algorithm is used for global sequence alignment?",
    options: [
      { id: "A", text: "Needleman–Wunsch" },
      { id: "B", text: "Smith–Waterman" },
      { id: "C", text: "BLAST" },
      { id: "D", text: "Clustal Omega" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which substitution matrix is most commonly used in protein alignment?",
    options: [
      { id: "A", text: "BLOSUM62" },
      { id: "B", text: "PAM250" },
      { id: "C", text: "Jukes–Cantor" },
      { id: "D", text: "Hamming matrix" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "What does 'ORF' stand for in genomics?",
    options: [
      { id: "A", text: "Open Reading Frame" },
      { id: "B", text: "Optimized RNA Fragment" },
      { id: "C", text: "Oligo Replication Factor" },
      { id: "D", text: "Organism Reference File" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which of the following is a primary protein database?",
    options: [
      { id: "A", text: "SwissProt" },
      { id: "B", text: "InterPro" },
      { id: "C", text: "Pfam" },
      { id: "D", text: "KEGG" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which tool predicts protein secondary structure?",
    options: [
      { id: "A", text: "PSIPRED" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "MAFFT" },
      { id: "D", text: "Clustal Omega" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which genome browser is widely used?",
    options: [
      { id: "A", text: "UCSC Genome Browser" },
      { id: "B", text: "PyMOL" },
      { id: "C", text: "MolProbity" },
      { id: "D", text: "Chimera" },
    ],
    correctOptionId: "A",
  },

  // --- INTERMEDIATE LEVEL ---
  {
    stem: "Which database provides pathway maps and metabolic information?",
    options: [
      { id: "A", text: "KEGG" },
      { id: "B", text: "Pfam" },
      { id: "C", text: "Ensembl" },
      { id: "D", text: "Reactome" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which tool is used for multiple sequence alignment?",
    options: [
      { id: "A", text: "ClustalW" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "HMMER" },
      { id: "D", text: "PSIPRED" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "The Smith–Waterman algorithm performs what type of alignment?",
    options: [
      { id: "A", text: "Global alignment" },
      { id: "B", text: "Local alignment" },
      { id: "C", text: "Multiple alignment" },
      { id: "D", text: "Progressive alignment" },
    ],
    correctOptionId: "B",
  },
  {
    stem: "Which measure is commonly used to evaluate sequence similarity?",
    options: [
      { id: "A", text: "E-value" },
      { id: "B", text: "R-square" },
      { id: "C", text: "P-value" },
      { id: "D", text: "Log-likelihood" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which algorithm is the foundation of BLAST?",
    options: [
      { id: "A", text: "Dynamic programming" },
      { id: "B", text: "Heuristic word matching" },
      { id: "C", text: "Monte Carlo simulation" },
      { id: "D", text: "Genetic algorithm" },
    ],
    correctOptionId: "B",
  },
  {
    stem: "Which of these is a genome annotation tool?",
    options: [
      { id: "A", text: "Augustus" },
      { id: "B", text: "AutoDock" },
      { id: "C", text: "PyMOL" },
      { id: "D", text: "Chimera" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which database contains ortholog groups across species?",
    options: [
      { id: "A", text: "OrthoDB" },
      { id: "B", text: "PDB" },
      { id: "C", text: "UniProtKB" },
      { id: "D", text: "DDBJ" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which method is widely used for constructing phylogenetic trees?",
    options: [
      { id: "A", text: "Neighbor-Joining" },
      { id: "B", text: "K-means clustering" },
      { id: "C", text: "Gradient Descent" },
      { id: "D", text: "Support Vector Machines" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which algorithm predicts RNA secondary structure?",
    options: [
      { id: "A", text: "RNAfold" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "HMMER" },
      { id: "D", text: "PSIPRED" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which of these databases is a protein family database?",
    options: [
      { id: "A", text: "Pfam" },
      { id: "B", text: "PDB" },
      { id: "C", text: "GenBank" },
      { id: "D", text: "dbSNP" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Hidden Markov Models (HMMs) are widely applied in bioinformatics for?",
    options: [
      { id: "A", text: "Predicting protein folding" },
      { id: "B", text: "Detecting sequence motifs" },
      { id: "C", text: "Clustering microarray data" },
      { id: "D", text: "Designing CRISPR guides" },
    ],
    correctOptionId: "B",
  },
  {
    stem: "Which tool is commonly used for homology modeling of proteins?",
    options: [
      { id: "A", text: "MODELLER" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "ClustalW" },
      { id: "D", text: "RNAfold" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which bioinformatics technique uses eigen decomposition of covariance matrices?",
    options: [
      { id: "A", text: "Principal Component Analysis (PCA)" },
      { id: "B", text: "Needleman–Wunsch" },
      { id: "C", text: "Neighbor-Joining" },
      { id: "D", text: "Markov Clustering" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "In next-generation sequencing, FASTQ format includes?",
    options: [
      { id: "A", text: "Sequence + quality scores" },
      { id: "B", text: "Only protein sequences" },
      { id: "C", text: "Only quality scores" },
      { id: "D", text: "Metabolic pathways" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which database stores information about SNPs?",
    options: [
      { id: "A", text: "dbSNP" },
      { id: "B", text: "UniProt" },
      { id: "C", text: "KEGG" },
      { id: "D", text: "Pfam" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which machine learning method is used for gene expression classification?",
    options: [
      { id: "A", text: "Support Vector Machines (SVM)" },
      { id: "B", text: "Needleman–Wunsch" },
      { id: "C", text: "Hidden Markov Models" },
      { id: "D", text: "Neighbor-Joining" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "ChIP-seq is primarily used for studying?",
    options: [
      { id: "A", text: "DNA-protein interactions" },
      { id: "B", text: "Protein folding pathways" },
      { id: "C", text: "RNA splicing" },
      { id: "D", text: "Epigenetic methylation only" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "The MEME suite is primarily used for?",
    options: [
      { id: "A", text: "Motif discovery" },
      { id: "B", text: "Protein docking" },
      { id: "C", text: "Phylogenetic tree building" },
      { id: "D", text: "Sequence compression" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which software is commonly used for protein-ligand docking?",
    options: [
      { id: "A", text: "AutoDock" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "PSIPRED" },
      { id: "D", text: "RNAfold" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which graph-based algorithm is used in de novo genome assembly?",
    options: [
      { id: "A", text: "De Bruijn graph" },
      { id: "B", text: "Kruskal’s algorithm" },
      { id: "C", text: "Ford–Fulkerson" },
      { id: "D", text: "Prim’s algorithm" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which software is widely used for molecular dynamics simulations?",
    options: [
      { id: "A", text: "GROMACS" },
      { id: "B", text: "AutoDock" },
      { id: "C", text: "Clustal Omega" },
      { id: "D", text: "BLAST" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "What does RPKM/FPKM normalize in RNA-seq analysis?",
    options: [
      {
        id: "A",
        text: "Read counts by transcript length and sequencing depth",
      },
      { id: "B", text: "Protein folding energy" },
      { id: "C", text: "Metabolic flux" },
      { id: "D", text: "Phylogenetic branch lengths" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which database is central for storing protein sequences?",
    options: [
      { id: "A", text: "UniProtKB" },
      { id: "B", text: "PDB" },
      { id: "C", text: "KEGG" },
      { id: "D", text: "Ensembl" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which technique is used to study transcriptome-wide RNA expression?",
    options: [
      { id: "A", text: "RNA-seq" },
      { id: "B", text: "ChIP-seq" },
      { id: "C", text: "ATAC-seq" },
      { id: "D", text: "DNase-seq" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which algorithm is used for progressive multiple sequence alignment?",
    options: [
      { id: "A", text: "ClustalW" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "Hidden Markov Models" },
      { id: "D", text: "PCA" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "What does the term 'motif' mean in bioinformatics?",
    options: [
      { id: "A", text: "Short recurring sequence pattern" },
      { id: "B", text: "3D fold of a protein" },
      { id: "C", text: "A metabolic pathway" },
      { id: "D", text: "An entire gene family" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which sequencing technology is known for long read lengths?",
    options: [
      { id: "A", text: "PacBio" },
      { id: "B", text: "Illumina" },
      { id: "C", text: "SOLiD" },
      { id: "D", text: "Ion Torrent" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which algorithm is used in Hidden Markov Models training?",
    options: [
      { id: "A", text: "Baum–Welch algorithm" },
      { id: "B", text: "Gradient Descent" },
      { id: "C", text: "K-means clustering" },
      { id: "D", text: "Needleman–Wunsch" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which of these is a protein domain database?",
    options: [
      { id: "A", text: "InterPro" },
      { id: "B", text: "PDB" },
      { id: "C", text: "GenBank" },
      { id: "D", text: "dbSNP" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which algorithm is often used in de novo motif discovery?",
    options: [
      { id: "A", text: "Expectation Maximization (EM)" },
      { id: "B", text: "Dynamic Programming" },
      { id: "C", text: "Markov Clustering" },
      { id: "D", text: "Support Vector Machines" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which statistical test is often applied in differential gene expression?",
    options: [
      { id: "A", text: "t-test" },
      { id: "B", text: "Chi-square test" },
      { id: "C", text: "ANOVA" },
      { id: "D", text: "All of the above" },
    ],
    correctOptionId: "D",
  },
  {
    stem: "Which file format stores 3D coordinates of biomolecules?",
    options: [
      { id: "A", text: "PDB" },
      { id: "B", text: "FASTA" },
      { id: "C", text: "GFF" },
      { id: "D", text: "SAM" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which method clusters genes with similar expression patterns?",
    options: [
      { id: "A", text: "Hierarchical clustering" },
      { id: "B", text: "Needleman–Wunsch" },
      { id: "C", text: "Smith–Waterman" },
      { id: "D", text: "Dynamic time warping" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which alignment tool uses profile HMMs for sensitive searches?",
    options: [
      { id: "A", text: "HMMER" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "MAFFT" },
      { id: "D", text: "ClustalW" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "What is the purpose of the Ensembl database?",
    options: [
      { id: "A", text: "Genome annotation and browsing" },
      { id: "B", text: "Protein–ligand docking" },
      { id: "C", text: "Metabolite profiling" },
      { id: "D", text: "3D protein folding simulation" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which sequencing method uses reversible terminator chemistry?",
    options: [
      { id: "A", text: "Illumina sequencing" },
      { id: "B", text: "Sanger sequencing" },
      { id: "C", text: "PacBio sequencing" },
      { id: "D", text: "Nanopore sequencing" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which file format is widely used for genome annotations?",
    options: [
      { id: "A", text: "GFF/GTF" },
      { id: "B", text: "FASTA" },
      { id: "C", text: "PDB" },
      { id: "D", text: "CSV" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which approach is used in multiple hypothesis testing correction?",
    options: [
      { id: "A", text: "False Discovery Rate (FDR)" },
      { id: "B", text: "E-value adjustment" },
      { id: "C", text: "Chi-square test" },
      { id: "D", text: "Regression modeling" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which visualization tool is popular for 3D molecular structures?",
    options: [
      { id: "A", text: "PyMOL" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "Augustus" },
      { id: "D", text: "MAFFT" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which technology enables single-cell transcriptomics?",
    options: [
      { id: "A", text: "10x Genomics Chromium" },
      { id: "B", text: "Microarrays" },
      { id: "C", text: "Northern blot" },
      { id: "D", text: "Sanger sequencing" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "What does PSI-BLAST stand for?",
    options: [
      { id: "A", text: "Position-Specific Iterated BLAST" },
      { id: "B", text: "Protein Sequence Integrated BLAST" },
      { id: "C", text: "Pathway Simulation in BLAST" },
      { id: "D", text: "Parallel Sequence Integration BLAST" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which database integrates information about metabolic pathways?",
    options: [
      { id: "A", text: "MetaCyc" },
      { id: "B", text: "PDB" },
      { id: "C", text: "GenBank" },
      { id: "D", text: "Pfam" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which library is widely used in Python for NGS data analysis?",
    options: [
      { id: "A", text: "Biopython" },
      { id: "B", text: "TensorFlow" },
      { id: "C", text: "NumPy" },
      { id: "D", text: "OpenCV" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "What is the role of 'reference genome' in NGS?",
    options: [
      { id: "A", text: "Acts as a template for read alignment" },
      { id: "B", text: "Stores protein 3D structures" },
      { id: "C", text: "Contains pathway maps" },
      { id: "D", text: "Defines expression thresholds" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which program is widely used for genome assembly?",
    options: [
      { id: "A", text: "SPAdes" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "ClustalW" },
      { id: "D", text: "RNAfold" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "What is the main limitation of Sanger sequencing?",
    options: [
      { id: "A", text: "Short read length" },
      { id: "B", text: "High error rate" },
      { id: "C", text: "Only works for RNA" },
      { id: "D", text: "Requires high temperatures" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which metric assesses assembly quality?",
    options: [
      { id: "A", text: "N50" },
      { id: "B", text: "E-value" },
      { id: "C", text: "GC content" },
      { id: "D", text: "Coverage depth" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which machine learning approach is common in protein function prediction?",
    options: [
      { id: "A", text: "Neural networks" },
      { id: "B", text: "Dynamic programming" },
      { id: "C", text: "Hidden Markov Models only" },
      { id: "D", text: "Sorting algorithms" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which experimental method validates protein–protein interactions?",
    options: [
      { id: "A", text: "Yeast two-hybrid assay" },
      { id: "B", text: "RNA-seq" },
      { id: "C", text: "ChIP-seq" },
      { id: "D", text: "Northern blot" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which sequencing technology directly detects base modifications like methylation?",
    options: [
      { id: "A", text: "Nanopore sequencing" },
      { id: "B", text: "Illumina sequencing" },
      { id: "C", text: "Sanger sequencing" },
      { id: "D", text: "SOLiD sequencing" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which software is used for multiple alignment visualization?",
    options: [
      { id: "A", text: "Jalview" },
      { id: "B", text: "BLAST" },
      { id: "C", text: "MODELLER" },
      { id: "D", text: "PyMOL" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which algorithm is often applied in phylogenomic tree inference using likelihood?",
    options: [
      { id: "A", text: "Maximum Likelihood" },
      { id: "B", text: "Neighbor-Joining" },
      { id: "C", text: "Parsimony" },
      { id: "D", text: "Monte Carlo Approximation" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which concept explains the non-random association of alleles?",
    options: [
      { id: "A", text: "Linkage disequilibrium" },
      { id: "B", text: "Hardy-Weinberg equilibrium" },
      { id: "C", text: "Genetic drift" },
      { id: "D", text: "Selection pressure" },
    ],
    correctOptionId: "A",
  },
  {
    stem: "Which type of database is STRING?",
    options: [
      { id: "A", text: "Protein–protein interaction database" },
      { id: "B", text: "Pathway database" },
      { id: "C", text: "Genomic variant database" },
      { id: "D", text: "RNA structure database" },
    ],
    correctOptionId: "A",
  },
];
// module.exports = bioinformaticsQuestions;

async function run() {
  await mongoose.connect(
    process.env.MONGO_URI || "mongodb://localhost:27017/quiz"
  );
  await Question.deleteMany({});
  await Question.insertMany(bioinformaticsQuestions);
  console.log("Seeded 50 bioinformatics questions ✅");
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
