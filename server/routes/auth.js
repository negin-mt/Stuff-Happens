import { Router } from "express";
import passport from "passport";

const router = Router();

router.post("/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).json({ success: false, message: info.message });
    }
    req.logIn(user, (err) => {
      if (err) return next(err);
      return res.json({ success: true, user: { id: user.id, username: user.username } });
    });
  })(req, res, next);
});


router.post("/logout", (req, res) => {
  req.logout(() => {
    res.json({ success: true });
  });
});


router.get("/session", (req, res) => {
  if (req.isAuthenticated()) {
    return res.json({ isAuthenticated: true, user: req.user });
  }
  return res.json({ isAuthenticated: false, user: null });
});

export default router;
