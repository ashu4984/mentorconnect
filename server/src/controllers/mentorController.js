import User from "../models/User.js";
import { sendEmail } from "../utils/sendEmail.js";

export const completeMentorProfile = async (req, res) => {
  const {
    university,
    program,
    graduationYear,
    expertise,
    bio,
    phone,
    availability,
    studentIdProof,
  } = req.body;

  try {
    const user = await User.findById(req.user._id);
    if (user.role !== "mentor") {
      return res
        .status(403)
        .json({ message: "Only mentors can complete this profile" });
    }

    user.profile = {
      ...user.profile,
      fullName: user.profile.fullName,
      university,
      program,
      graduationYear,
      expertise: expertise || [],
      bio,
      phone,
      availability: availability?.map((d) => new Date(d)) || [],
      studentIdProof,
    };
    user.isApproved = false;
    await user.save();

    // Notify all admins
    const admins = await User.find({ role: "admin" });
    for (const admin of admins) {
      await sendEmail({
        to: admin.email,
        subject: "New Mentor Application",
        html: `<p><strong>${user.profile.fullName}</strong> from <strong>${university}</strong> applied to be a mentor.</p>`,
      });
    }

    res.json({ message: "Profile submitted for approval" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const searchMentors = async (req, res) => {
  const { university, program, expertise, page = 1, limit = 10 } = req.query;

  const query = {
    role: "mentor",
    isActive: true,
    // isApproved: true, // Relaxed for testing phase - allows booking new mentors
  };

  if (university) query["profile.university"] = new RegExp(university, "i");
  if (program) query["profile.program"] = new RegExp(program, "i");
  if (expertise) query["profile.expertise"] = { $in: [expertise] };

  try {
    const mentorsRaw = await User.find(query)
      .select(
        "profile.fullName profile.photo profile.university profile.program profile.rating profile.bio profile.expertise profile.availability profile.totalReviews"
      )
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .lean();

    const mentors = mentorsRaw.map(mentor => {
      // Return raw availability so timezone formatting handles it cleanly client-side
      if (mentor.profile && mentor.profile.availability) {
        mentor.profile.availability = mentor.profile.availability;
      }
      return mentor;
    });

    const total = await User.countDocuments(query);

    res.json({
      mentors,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMentorProfile = async (req, res) => {
  try {
    const mentor = await User.findById(req.params.id)
      .select("-password")
      .lean();

    if (!mentor || mentor.role !== "mentor") {
      return res
        .status(404)
        .json({ message: "Mentor not found" });
    }

    if (mentor.profile && mentor.profile.availability) {
      // Allow the client to filter past dates by local timezone, just pass raw available dates
      mentor.profile.availability = mentor.profile.availability;
    }

    res.json(mentor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// NEW: Get my mentor profile
export const getMyMentorProfile = async (req, res) => {
  try {
    const mentor = await User.findById(req.user._id).select("-password").lean();

    if (!mentor || mentor.role !== "mentor") {
      return res.status(404).json({ message: "Mentor profile not found" });
    }

    res.json(mentor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// NEW: Update mentor profile
export const updateMentorProfile = async (req, res) => {
  const { fullName, phone, bio, photo, expertise } = req.body;

  try {
    const user = await User.findById(req.user._id);

    if (user.role !== "mentor") {
      return res
        .status(403)
        .json({ message: "Only mentors can update mentor profile" });
    }

    // Update allowed fields (university/program cannot be changed)
    if (fullName) user.profile.fullName = fullName;
    if (phone) user.profile.phone = phone;
    if (bio) user.profile.bio = bio;
    if (photo) user.profile.photo = photo;
    if (expertise) user.profile.expertise = expertise;

    await user.save();

    res.json({
      success: true,
      message: "Mentor profile updated successfully",
      mentor: user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// NEW: Update availability
export const updateAvailability = async (req, res) => {
  const { availability } = req.body;

  try {
    const user = await User.findById(req.user._id);

    if (user.role !== "mentor") {
      return res
        .status(403)
        .json({ message: "Only mentors can update availability" });
    }

    if (!Array.isArray(availability)) {
      return res
        .status(400)
        .json({ message: "Availability must be an array of dates" });
    }

    // Convert to dates and validate
    const validDates = availability
      .map((date) => new Date(date))
      .filter((date) => !isNaN(date.getTime()));

    user.profile.availability = validDates;
    await user.save();

    res.json({
      success: true,
      message: "Availability updated successfully",
      availability: user.profile.availability,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const toggleFollowMentor = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const mentorId = req.params.id;

    if (!user.profile.followedMentors) {
      user.profile.followedMentors = [];
    }

    const index = user.profile.followedMentors.indexOf(mentorId);
    const isFollowing = index > -1;

    if (isFollowing) {
      user.profile.followedMentors.splice(index, 1);
    } else {
      user.profile.followedMentors.push(mentorId);
    }

    await user.save();
    res.json({
      success: true,
      isFollowing: !isFollowing,
      message: isFollowing ? "Unfollowed mentor" : "Following mentor",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
