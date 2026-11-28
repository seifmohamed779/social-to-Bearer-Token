// import type express  from "express";
export function globalerrMiddel(err, req, res, next) {
    console.log({ err });
    console.log(res.status(404).json({ err: err.message }));
}
