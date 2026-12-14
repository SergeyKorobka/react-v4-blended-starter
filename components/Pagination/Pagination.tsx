import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PostsQuery } from "@/types/post";
import styles from "./Pagination.module.css";

type PaginationProps = {
  page: number;
  totalPages: number;
  filters: PostsQuery;
};

// TODO: напиши функцію getPageUrl(pageNumber), яка збирає адресу /posts
// із заданих значень filters і параметра page (для першої сторінки page
// в адресі немає). Previous і Next — Link на сусідні сторінки, а на першій
// і останній сторінці — <a> без href з role="link" і aria-disabled="true"
// (див. ТЗ)

export function Pagination({ page, totalPages }: PaginationProps) {
  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <Link className="button buttonSecondary" href="/posts">
        <ChevronLeft size={18} aria-hidden />
        Previous
      </Link>
      <p className={styles.info}>
        Page <strong>{page}</strong> of {totalPages}
      </p>
      <Link className="button buttonSecondary" href="/posts">
        Next
        <ChevronRight size={18} aria-hidden />
      </Link>
    </nav>
  );
}
