import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from "./routes/adminRoutes.js";
import prototypeRoutes from "./routes/prototypeRoutes.js";
import facilityRoutes from "./routes/facilityRoutes.js";
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'APIC ProtoHub API is running',
  });
});
app.use('/api/v1/auth', authRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use(
  "/api/v1/prototypes",
  prototypeRoutes
);
app.use("/api/v1/facilities", facilityRoutes);
export default app;