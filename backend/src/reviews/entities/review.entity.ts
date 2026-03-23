import { Booking } from 'src/bookings/entities/booking.entity';
import { Room } from 'src/rooms/entities/room.entity';
import { User } from 'src/users/entities/user.entity';
import { 
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
  Check,
} from 'typeorm';

@Entity('reviews')

@Index(['roomId'])     // tăng tốc query review theo room
@Index(['reviewerId']) // tăng tốc query review theo user

// đảm bảo rating từ 1 -> 5
@Check('"overallRating" >= 1 AND "overallRating" <= 5')

export class Review {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  // ID người review
  @Column({ nullable: true })
  reviewerId: string;

  // @ManyToOne(() => User, (user) => user.reviews, { onDelete: 'SET NULL' })
  // @JoinColumn({ name: 'reviewerId' })
  // reviewer: User;

  // // ID phòng được review
  // @Column({ nullable: true })
  // roomId: string;

  // @ManyToOne(() => Room, (room) => room.reviews, { onDelete: 'SET NULL' })
  // @JoinColumn({ name: 'roomId' })
  // room: Room;

  // // Booking liên quan (chỉ user đã booking mới review)
  // @Column({ nullable: true })
  // bookingId: string;

  // @ManyToOne(() => Booking, { onDelete: 'SET NULL', nullable: true })
  // @JoinColumn({ name: 'bookingId' })
  // booking: Booking;

  // ===== Rating =====

  // Rating tổng (1 - 5)
  @Column({ type: 'decimal', precision: 3, scale: 2 })
  overallRating: number;

  // Độ sạch sẽ
  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  cleanlinessRating: number;

  // Độ chính xác mô tả
  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  accuracyRating: number;

  // Check-in
  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  checkInRating: number;

  // Giao tiếp với host
  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  communicationRating: number;

  // Vị trí
  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  locationRating: number;

  // Giá trị so với tiền
  @Column({ type: 'decimal', precision: 3, scale: 2, nullable: true })
  valueRating: number;

  // Nội dung review
  @Column({ type: 'text' })
  content: string;

  // ===== Phản hồi của host =====

  // Nội dung host trả lời
  @Column({ type: 'text', nullable: true })
  hostResponse: string;

  // Thời gian host trả lời
  @Column({ nullable: true })
  hostRespondedAt: Date;

  // ===== Hình ảnh trong review =====

  @Column({ type: 'jsonb', default: '[]' })
  images: {
    url: string;
    caption?: string;
  }[];

  // Review có hiển thị public hay không
  @Column({ default: true })
  isPublished: boolean;

  // Admin ẩn review vi phạm
  @Column({ default: false })
  isHidden: boolean;

  // Số lượt đánh dấu "helpful"
  @Column({ default: 0 })
  helpfulCount: number;

  // Thời gian tạo
  @CreateDateColumn()
  createdAt: Date;

  // Thời gian cập nhật
  @UpdateDateColumn()
  updatedAt: Date;
}