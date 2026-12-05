import { mkdirSync as mkDirSol, writeFileSync as wrSol } from "node:fs";
const solSundayCall = "SOL closes Sunday near $60.25, range $58-$62: the -16% flush to a $52 wick liquidated late longs, leaving seller exhaustion and short-covering to retrace half the $68.51-to-$52 leg into thin weekend liquidity. A close below $52 voids the call.";
const solOutRoot = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkDirSol(solOutRoot, { recursive: true });
wrSol(`${solOutRoot}/entry.txt`, solSundayCall);
