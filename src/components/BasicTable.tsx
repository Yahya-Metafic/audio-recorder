import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import "../CSS Files/FirstFile.css";
import { useState } from "react";

type BasicTableProps = {
  rows: string[];
};

export default function BasicTable({ rows }: BasicTableProps) {
  const [url, setUrl] = useState('');

  const handleClick = (row:string) => {
    setUrl(row);
  };

  return (
    <>
      <TableContainer component={Paper} sx={{marginBottom: 2, backgroundColor: '#f5f5f5'}}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Audio</TableCell>
              <TableCell align="right">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow
                key={index}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {index + 1}
                </TableCell>
                <TableCell
                  align="right"
                  className="playBtn"
                  onClick={() => handleClick(row)}
                >
                  Play
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <audio controls src={url} autoPlay />
    </>
  );
}
