import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CreateRfp from './pages/CreateRfp';
import SubmitProposal from './pages/SubmitProposal';
import CompareProposals from './pages/CompareProposals';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create" element={<CreateRfp />} />
        <Route path="/submit-proposal/:rfpId" element={<SubmitProposal />} />
        <Route path="/compare/:rfpId" element={<CompareProposals />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;